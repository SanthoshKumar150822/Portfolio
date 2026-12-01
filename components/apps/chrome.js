import React, { Component } from 'react';

export class Chrome extends Component {
    constructor() {
        super();
        this.home_url = './portfolio/index.html'; // same page as the About Santhosh app
        this.home_display_url = 'localhost:1508'; // label only; the page itself is ./portfolio/index.html
        this.state = {
            url: this.home_url,
            display_url: this.home_display_url,
        }
    }

    storeVisitedUrl = () => { } // not persisted on purpose: Chrome always opens on the portfolio

    refreshChrome = () => {
        document.getElementById("chrome-screen").src += '';
    }

    goToHome = () => {
        this.setState({ url: this.home_url, display_url: this.home_display_url });
        this.refreshChrome();
    }

    checkKey = (e) => {
        if (e.key === "Enter") {
            let url = e.target.value;
            let display_url = "";

            url = url.trim();
            if (url.length === 0) return;
            const hasScheme = /^https?:\/\//i.test(url);
            const looksLikeAddress = !/\s/.test(url) && (hasScheme || /^[^\s\/]+\.[a-z]{2,}(:\d+)?([\/?#].*)?$/i.test(url));

            if (looksLikeAddress) {
                if (!hasScheme) url = "https://" + url;
                url = encodeURI(url);
                display_url = url;
                if (url.includes("google.com")) { // 😅
                    url = 'https://www.google.com/webhp?igu=1';
                    display_url = "https://www.google.com";
                }
            } else {
                // plain text -> web search (Bing allows being shown inside an iframe)
                url = "https://www.bing.com/search?q=" + encodeURIComponent(url);
                display_url = url;
            }
            this.setState({ url, display_url });
            this.storeVisitedUrl(url, display_url);
            document.getElementById("chrome-url-bar").blur();
        }
    }

    handleDisplayUrl = (e) => {
        this.setState({ display_url: e.target.value });
    }

    displayUrlBar = () => {
        return (
            <div className="w-full pt-0.5 pb-1 flex justify-start items-center text-white text-sm border-b border-gray-900">
                <div onClick={this.refreshChrome} className=" ml-2 mr-1 flex justify-center items-center rounded-full bg-gray-50 bg-opacity-0 hover:bg-opacity-10">
                    <img className="w-5" src="./themes/Yaru/status/chrome_refresh.svg" alt="Ubuntu Chrome Refresh" />
                </div>
                <div onClick={this.goToHome} className=" mr-2 ml-1 flex justify-center items-center rounded-full bg-gray-50 bg-opacity-0 hover:bg-opacity-10">
                    <img className="w-5" src="./themes/Yaru/status/chrome_home.svg" alt="Ubuntu Chrome Home" />
                </div>
                <input onKeyDown={this.checkKey} onChange={this.handleDisplayUrl} value={this.state.display_url} id="chrome-url-bar" className="outline-none bg-ub-grey rounded-full pl-3 py-0.5 mr-2 flex-grow text-gray-300 focus:text-white" type="url" spellCheck={false} autoComplete="off" />
                <a href={this.state.url} target="_blank" rel="noreferrer noopener" title="Open in new tab" className="mr-3 px-2 text-gray-300 hover:text-white rounded-full hover:bg-gray-50 hover:bg-opacity-10">&#8599;</a>
            </div>
        );
    }

    render() {
        return (
            <div className="h-full w-full flex flex-col bg-ub-cool-grey">
                {this.displayUrlBar()}
                <iframe src={this.state.url} className="flex-grow" id="chrome-screen" frameBorder="0" title="Ubuntu Chrome Url"></iframe>
            </div>
        )
    }
}

export default Chrome

export const displayChrome = () => {
    return <Chrome> </Chrome>;
}

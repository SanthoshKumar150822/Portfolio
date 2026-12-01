import React from 'react'

// Viewer is https://github1s.com (VS Code UI over any public GitHub repo).
export default function VsCode() {
    return (
        <iframe src="https://github1s.com/SanthoshKumar150822/Portfolio/blob/HEAD/README.md" frameBorder="0" title="VsCode" className="h-full w-full bg-ub-cool-grey"></iframe>
    )
}

export const displayVsCode = () => {
    return <VsCode> </VsCode>;
}

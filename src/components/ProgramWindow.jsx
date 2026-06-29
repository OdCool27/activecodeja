import './ProgramWindow.css'
import useProgramTyping from '../hooks/useProgramTyping.js'

function ProgramWindow(){

    const lines =[
        `<span class="comment">//Building your digital future</span>`,

        `<span><span class="keyword">const</span> business = <span class="function">createSolution</span>({`,
        `&nbsp;&nbsp;website : <span class="string">"custom"</span>,`,
        `&nbsp;&nbsp;application : <span class="string">"scalable"</span>,`,
        `&nbsp;&nbsp;ai : <span class="string">"intelligent"</span>,`,
        `&nbsp;&nbsp;growth : <span class="string">"unlimited"</span>`,
        `});</span>`,

        `<span class="comment">//Your success begins here</span>`,

        `<span><span class="keyword">await</span> business<span class="function">.launch()</span>;</span>`
    ];

    const { displayedLines, lineIndex } = useProgramTyping(lines);

    return (
        <div className="programWindow">
            <div className="window-border">
                <div className="windowHead">
                    <p>activecode.js</p>
                    <div className="shapes">
                        <div className="circle"></div>
                        <div className="circle"></div>
                        <div className="circle"></div>
                    </div>
                </div>
                <div className="container">

                    {displayedLines.map((line, i) => (
                        <p
                            key={i}
                            className="code-line"
                            dangerouslySetInnerHTML={{
                                __html:
                                    i === lineIndex
                                        ? line + `<span class="cursor">|</span>`
                                        : line
                            }}
                        />
                    ))}

                </div>
            </div>
        </div>
    )
}

export default ProgramWindow;
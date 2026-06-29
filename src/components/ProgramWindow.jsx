import './ProgramWindow.css'

function ProgramWindow(){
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
                    <br/>
                    <p className="comment">//Building your digital future</p>

                    <p><span className="keyword">const</span> business = <span className="function">createSolution</span>({"{"}<br/>
                        &nbsp; website : <span className="string">"custom"</span><br/>
                        &nbsp; application : <span className="string">"scalable"</span><br/>
                        &nbsp; ai : <span className="string">"intelligent"</span><br/>
                        &nbsp; growth : <span className="string">"unlimited"</span><br/>
                        {"}"});
                    </p>

                    <br/>
                    <p className="comment">//Your success begins here</p>

                    <p><span className="keyword">await</span> business<span className="function">.launch()</span>;</p>
                </div>
            </div>
        </div>
    )
}

export default ProgramWindow;
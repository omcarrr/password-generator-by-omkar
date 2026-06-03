import { useState, useCallback, useEffect, useRef } from "react";
function App() {
    const [length, setLength] = useState(8);
    const [numAllowed, setNumAllowed] = useState(false);
    const [charAllowed, setCharAllowed] = useState(true);
    const [password, setPassword] = useState("Generate a Password here");
    //useRef hook

    const passwordRef = useRef(null);

    //useCallback hook

    const passwordGenerator = useCallback(() => {
        let pass = "";
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        if (numAllowed) {
            str += "0123456789"
        }
        if (charAllowed) {
            str += "!@#$%^&*()+=-{};':,.<>/?\|"
        }
        for (let i = 0; i < length; i++) {
            let char = Math.floor(Math.random() * str.length);
            pass += str.charAt(char);
        }
        setPassword(pass);
    }, [length, numAllowed, charAllowed])
    const copyPasswordToClipboard = useCallback(() => {
        passwordRef.current?.select();
        passwordRef.current?.setSelectionRange(0, 100);
        window.navigator.clipboard.writeText(password)
    }, [password])


    useEffect(() => {
        passwordGenerator()
    }, [length, numAllowed, charAllowed, passwordGenerator])
    return (
        <div className='min-h-screen flex items-center justify-center' >
            <div className="w-full  max-w-md mx-auto   shadow-md rounder-lg px-4 my-8 rounded-xl text-black-  bg-green-900">
                <h1 className='text-white  text-shadow-xs text-shadow text-xl text-center my-3'>Password Generator</h1>
                <div className='flex  rounded-lg overflow-hidden  mb-4'>
                    <input

                        type="text"
                        value={password}
                        className="outline-none bg-white w-full py-2 mx-2  my-2 px-3 rounded-2xl"
                        placeholder="Password"
                        readOnly
                        ref={passwordRef}
                    />
                    <button
                        onClick={copyPasswordToClipboard}
                        className='outline-none rounded-3xl text-black bg-white mx-2 py-0.5 shrink-0 transition-colors duration-200 active:scane-95 active:bg-green-100 cursor-pointer active:shadow-2xl hover:bg-green-600 px-3 '>Copy</button>
                </div>
                <div className='flex text-sm text-white mb-3 gap-x-2'>
                    <div className='flex items-center gap-x-1'>
                        <input type="range" min={6} max={100} value={length} className='cursor-pointer'
                            onChange={(e) => { setLength(e.target.value) }}
                        /><label>Length: {length}  || </label>

                    </div>
                    <div className='flex items-center gap-x-1'>
                        <input type="checkbox"
                            defaultChecked={numAllowed}
                            id="numberInput"
                            onChange={() => {
                                setNumAllowed(((prev) => !prev));
                            }}
                        /><label className='text-white'>Numbers ||</label>
                    </div>
                    <div className='flex items-center gap-x-1'>
                        <input type="checkbox"
                            defaultChecked={charAllowed}
                            id="charInput"
                            onChange={() => {
                                setCharAllowed(((prev) => !prev));
                            }}
                        /><label>Characters</label>
                    </div>
                </div>

            </div>
        </div>

    )
}

export default App


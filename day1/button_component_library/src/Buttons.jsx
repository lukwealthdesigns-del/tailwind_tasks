function Buttons() {
    return(
        <div className="flex flex-col max-w-lg mx-auto bg-white rounded-lg shadow-lg overflow-hidden p-5">
            <button className="px-15 my-5 py-5 bg-green-500 text-white font-bold shadow-lg rounded-lg">Primary</button>
            <button className="px-15 my-5 py-5 bg-white border-2 border-green-500 text-green-500 font-bold shadow-lg rounded-lg">Secondary</button>
            <button className="px-15 my-5 py-5 bg-red-500 text-white font-bold shadow-lg rounded-lg">Danger</button>
            <button className="px-15 my-5 py-5 bg-green-500 text-white font-bold shadow-lg rounded-lg">Success</button>
            <button className="px-15 my-5 py-10 bg-blue-500 text-white font-bold shadow-lg rounded-lg text-2xl">Large Size</button>
            <button className="my-5 py-3 bg-black text-white font-bold shadow-lg rounded-lg">Small Size</button>

        </div>
    )
}

export default Buttons;
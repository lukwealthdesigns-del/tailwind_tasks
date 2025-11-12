function Dashboard() {
    return(
        <div>
            <div className="flex justify-between items-center max-w-auto mx-auto bg-white shadow-lg h-20 px-50">
                <div className="flex items-center gap-4">
                    <div className="bg-green-700 rounded-full h-8 w-8"></div>
                    <div className="">
                        <h1 className="font-bold text-xl">Welcome, Lukman Ibrahim</h1>
                        <p className="text-gray-600 text-s">AI Developers Course</p>
                    </div>
                </div>
                <div>Logout</div>

            </div>
            <div className="mx-50">
                <div className="flex justify-between items-center max-w-auto mx-auto bg-white shadow-lg h-25 px-5 mt-10 border border-gray-200">
                    <div>📖 Select Course</div>
                    <select className="border border-gray-500 px-5 py-2 rounded-sm">AI Developers Course
                        <option>-- Select a course --</option>
                        <option>AI Developers Course</option>
                    </select>
                </div>
            </div>
            <div className="mx-50 flex justify-between gap-10">
                <div className="flex justify-between w-150  bg-white shadow-lg h-100 px-5 mt-10 border border-gray-200 py-4">
                    <h1 className="font-semibold text-xl">Mark Attendance</h1>
                    <div>

                    </div>

                </div>
                <div className="flex justify-between  w-150 bg-white shadow-lg h-100 px-5 mt-10 border border-gray-200">

                </div>
            </div>
        </div>
    )
}

export default Dashboard;
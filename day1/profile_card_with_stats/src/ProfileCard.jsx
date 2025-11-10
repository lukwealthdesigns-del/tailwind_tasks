function ProfileCard() {

    return(
        <div className="max-w-lg mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-40 bg-gradient-to-r from-green-500 via-white to-green-500">

            </div>
            <div className="relative px-6 -mt-16">
                <div className="w-50 h-50 bg-gray-300 rounded-full border-4 border-white mx-auto">

                </div>
            </div>

            <div className="text-center mt-3">
                <h1 className="font-bold text-3xl">IBRAHIM LUKMAN ADEBAYO</h1>
                <p className="font-medium text-2xl mt-3 text-gray-600">AI DEVELOPER</p>
                <p className="font-medium text-sm mt-3 text-gray-600">Abeokuta, Ogun State</p>

            </div>
            <div className="flex justify-around mx-5 my-8">
                <div className="text-center shadow-lg px-5 py-3">
                    <p className="text-2xl font-bold text-naija-green">10k</p>
                    <p className="text-xs text-gray-600 uppercase">Followers</p>
                </div>
                <div className="text-center shadow-lg px-5 py-3">
                    <p className="text-2xl font-bold text-naija-green">200k</p>
                    <p className="text-xs text-gray-600 uppercase">Posts</p>
                </div>
                <div className="text-center shadow-lg px-5 py-3">
                    <p className="text-2xl font-bold text-naija-green">1M</p>
                    <p className="text-xs text-gray-600 uppercase">Likes</p>
                </div>
            </div>
            <div className="text-center mx-5 mb-5">
                <p>I'm an intense AI Developer focused on building smart and scalable AI powered apps to solve real world problems.</p>
            </div>
            <div className="flex justify-center my-15">
                <button className="px-15 py-5 bg-green-500 text-white font-bold shadow-lg rounded-lg">Follow </button>
            </div>
           
        </div>
    )
}

export default ProfileCard;
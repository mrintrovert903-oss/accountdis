import { useNavigate } from "react-router-dom"
import img from '../assets/wel.png'
const WelcomePage = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-sm bg-white p-6 rounded-xl shadow-lg">
        <img src={img}/>
        <h1 className="text-2xl font-bold text-gray-900 mb-2 mt-6">
          Welcome to PopX
        </h1>

        <p className="text-gray-500 text-sm mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <button
          onClick={() => navigate("/register")}
          className="w-full bg-purple-600 text-white py-3 rounded-md font-semibold mb-3 hover:bg-purple-700 transition"
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-purple-100 text-purple-700 py-3 rounded-md font-semibold hover:bg-purple-200 transition"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  )
}

export default WelcomePage

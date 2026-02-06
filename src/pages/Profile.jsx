import { useEffect, useState } from "react";
import API from "../API";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("api/account/my-profile").then(res => setUser(res.data));
  }, []);

  if (!user) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-sm mx-auto shadow-lg rounded-lg bg-white">
      <div className=" shadow-l rounded-lg bg-white ">
        <h3 className="font-semibold text-lg px-4 py-4 mt-6">Account Settings</h3>
        </div>

      <div className="px-3 py-4 gap-4 items-center mt-2 bg-gray-100 rounded-">
        <div className="">
        <img
          src="https://i.pravatar.cc/100"
          className="w-16 h-16 rounded-full"
        />
        <div>
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      </div>
      <div className="mb-auto">
      <p className="text-gray-600 text-sm mt-4 ">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>
      </div>
    </div>
    </div>
  );
};

export default Profile;

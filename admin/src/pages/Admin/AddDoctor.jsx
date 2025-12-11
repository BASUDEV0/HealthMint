import { useContext, useState } from "react";
import { UserPlus, Image as ImageIcon, UserIcon } from "lucide-react";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
    const [docImg, setDocImg] = useState(false);
    const { backendUrl, Token } = useContext(AdminContext)
    const [isLoading, setIsLoading] = useState(false)
    const [doctorData, setDoctorData] = useState({
        name: "",
        email: "",
        password: "",
        speciality: "General physician",
        degree: "",
        experience: "1 year",
        fees: "",
        address1: "",
        address2: "",
        about: "",
    });

    const handleChange = (e) => {
        setDoctorData({
            ...doctorData,
            [e.target.name]: e.target.value,
        });
    };

    const handleImage = (e) => {
        setDocImg(e.target.files[0]); // store actual file
    };


    // const onsubmitHandler = async (e) => {
    //     e.preventDefault();
    //     try {
    //         if (!docImg) {
    //             return toast.error("image not selected")
    //         }

    //         const formData = new FormData();
    //         formData.append("image", docImg),
    //             formData.append("name", doctorData.name),
    //             formData.append("email", doctorData.email),
    //             formData.append("password", doctorData.password),
    //             formData.append("speciality", doctorData.speciality),
    //             formData.append("degree", doctorData.degree),
    //             formData.append("experience", doctorData.experience),
    //             formData.append("fees", doctorData.fees),
    //             formData.append("about", doctorData.about),
    //             formData.append("address", JSON.stringify({ line1: doctorData.address1, line2: doctorData.address2 }))

    //         const { data } = await axios.post(backendUrl + "/api/admin/add-doctor", formData, {
    //             headers: {
    //                 "Authorization": `Bearer ${aToken}`,
    //                 "Content-Type": "multipart/form-data"
    //             }
    //         })
    //         console.log(aToken)
    //         if (data.success) {
    //             toast.success(data.message)
    //         } else {
    //             toast.error(data.message)
    //         }
    //     }
    //     catch (error) {
    //         toast.error(error.message)
    //     }
    // };

    const onsubmitHandler = async (e) => {
        e.preventDefault();
        try {
            setIsLoading(true)
            if (!docImg) return toast.error("Image not selected");

            const formData = new FormData();
            formData.append("image", docImg); // actual file
            formData.append("name", doctorData.name);
            formData.append("email", doctorData.email);
            formData.append("password", doctorData.password);
            formData.append("speciality", doctorData.speciality);
            formData.append("degree", doctorData.degree);
            formData.append("experience", doctorData.experience);
            formData.append("fees", doctorData.fees);
            formData.append("about", doctorData.about);
            formData.append(
                "address",
                JSON.stringify({ line1: doctorData.address1, line2: doctorData.address2 })
            );

            const { data } = await axios.post(
                backendUrl + "/api/admin/add-doctor",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${Token}`
                    }
                }
            );

            if (data.success) {
                toast.success(data.message);
                setDoctorData({
                    name: "",
                    email: "",
                    password: "",
                    speciality: "General physician",
                    degree: "",
                    experience: "1 year",
                    fees: "",
                    address1: "",
                    address2: "",
                    about: "",
                });

                setDocImg(false);
            }
            else toast.error(data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            setIsLoading(false)
        }
    };


    return (
        <main className="flex-1  p-2 w-full bg-gray-100">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <UserPlus size={28} className="text-blue-600" />
                Add New Doctor
            </h1>
            <form
                onSubmit={onsubmitHandler}
                className="
          bg-white 
          p-8 
          rounded-2xl 
          shadow-xl 
          border 
          max-w-3xl
          w-full
        "
            >
                {/* IMAGE UPLOAD */}
                <div className="flex items-center gap-5 mb-8">
                    <label
                        htmlFor="doc-img"
                        className="
              h-32 w-32 
              bg-gray-50 
              border 
              border-gray-300 
              rounded-xl 
              flex 
              flex-col 
              items-center 
              justify-center 
              cursor-pointer 
              hover:bg-gray-100 
              transition
            "
                    >
                        {docImg ? (
                            <img
                                src={URL.createObjectURL(docImg)}
                                alt="preview"
                                className="h-full w-full rounded-xl object-cover"
                            />
                        ) : (
                            <>
                                <UserIcon size={35} className="opacity-60" />
                                <p className="text-xs text-gray-500 mt-2">Upload</p>
                            </>
                        )}
                    </label>

                    <input type="file" id="doc-img" hidden onChange={handleImage} />

                    <div>
                        <p className="font-medium text-gray-700">Doctor Photo</p>
                        <p className="text-sm text-gray-500">Click to upload image</p>
                    </div>
                </div>

                {/* FORM FIELDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="space-y-4">
                        <div>
                            <p className="font-medium mb-1">Doctor Name</p>
                            <input
                                onChange={handleChange}
                                value={doctorData.name}
                                name="name"
                                className="w-full p-3 border 
                                rounded-xl outline-blue-500 shadow-sm"
                                placeholder="Enter name"
                                required
                            />
                        </div>

                        <div>
                            <p className="font-medium mb-1">Email</p>
                            <input
                                onChange={handleChange}
                                value={doctorData.email}
                                name="email"
                                type="email"
                                className="w-full p-3 border rounded-xl outline-blue-500 shadow-sm"
                                placeholder="Enter email"
                                required
                            />
                        </div>

                        <div>
                            <p className="font-medium mb-1">Password</p>
                            <input
                                onChange={handleChange}
                                value={doctorData.password}
                                name="password"
                                type="password"
                                className="w-full p-3 border rounded-xl outline-blue-500 shadow-sm"
                                placeholder="Enter password"
                                required
                            />
                        </div>

                        <div>
                            <p className="font-medium mb-1">Experience</p>
                            <select
                                onChange={handleChange}
                                value={doctorData.experience}
                                name="experience"
                                className="w-full p-3 border rounded-xl outline-blue-500 shadow-sm"
                                required
                            >
                                <option value="1">1 year</option>
                                <option value="2">2 years</option>
                                <option value="3">3 years</option>
                                <option value="4">4 years</option>
                                <option value="5">5 years</option>
                                <option value="10">10+ years</option>
                            </select>
                        </div>
                        <div>
                            <p className="font-medium mb-1">Fees</p>
                            <input
                                onChange={handleChange}
                                value={doctorData.fees}
                                name="fees"
                                type="number"
                                className="w-full p-3 border rounded-xl outline-blue-500 shadow-sm"
                                placeholder="fees"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <p className="font-medium mb-1">Speciality</p>
                            <select
                                onChange={handleChange}
                                value={doctorData.speciality}
                                name="speciality"
                                className="w-full p-3 border rounded-xl outline-blue-500 shadow-sm"
                                required
                            >
                                <option value="General physician">General physician</option>
                                <option value="Dermatologist">Dermatologist</option>
                                <option value="Pediatrician">Pediatrician</option>
                                <option value="Gynecologist">Gynecologist</option>
                                <option value="Neurologist">Neurologist</option>
                                <option value="Gastroenterologist">Gastroenterologist</option>
                            </select>
                        </div>

                        <div>
                            <p className="font-medium mb-1">Degree</p>
                            <input
                                onChange={handleChange}
                                value={doctorData.degree}
                                name="degree"
                                type="text"
                                className="w-full p-3 border rounded-xl outline-blue-500 shadow-sm"
                                placeholder="Example: MBBS, MD"
                                required
                            />
                        </div>

                        <div>
                            <p className="font-medium mb-1">Address</p>
                            <input
                                onChange={handleChange}
                                value={doctorData.address1}
                                name="address1"
                                className="w-full p-3 border rounded-xl outline-blue-500 shadow-sm mb-2"
                                placeholder="Address Line 1"
                                required
                            />
                            <input
                                onChange={handleChange}
                                value={doctorData.address2}
                                name="address2"
                                className="w-full p-3 border rounded-xl outline-blue-500 shadow-sm"
                                placeholder="Address Line 2"
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* ABOUT */}
                <div className="mt-6">
                    <p className="font-medium mb-1">About Doctor</p>
                    <textarea
                        onChange={handleChange}
                        value={doctorData.about}
                        name="about"
                        className="w-full p-4 border rounded-xl outline-blue-500 shadow-sm"
                        rows={4}
                        placeholder="Write something about doctor..."
                        required
                    />
                </div>



                {/* {isLoading ? <p>processinf....</p> :
                    <button

                        className="
            mt-6 
            w-full 
            bg-blue-600 
            hover:bg-blue-700 
            text-white 
            py-3 
            rounded-xl 
            text-lg 
            font-medium 
            shadow-md 
            transition
          "
                        type="submit"
                    >
                        Add Doctor
                    </button>
                } */}


                {/* BUTTON */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full mt-5 py-3 rounded-md text-white font-medium 
    ${isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
                >
                    {isLoading ? "Submitting..." : "Add Doctor"}
                </button>



            </form>
        </main>
    );
};

export default AddDoctor;

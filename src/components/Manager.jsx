import React, { useEffect, useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import "react-toastify/dist/ReactToastify.css";

const Manager = () => {
  const ref = useRef();
  const refPassword = useRef();

  const showPassword = () => {
    if (ref.current.src.includes("hidden.png")) {
      refPassword.current.type = "password";
      ref.current.src = "eye.png";
    } else {
      refPassword.current.type = "text";
      ref.current.src = "hidden.png";
    }
  };

  const [passArray, setPassArray] = useState([]);
  const [form, setform] = useState({ site: "", username: "", password: "" });

  const getPasswords = async () => {
    try {
      let req = await fetch("http://localhost:3000/");
      let passwords = await req.json();
      if (passwords) {
        setPassArray(passwords);
        console.log(passwords);
      }
    } catch (error) {
      toast.error("❌ Failed to fetch passwords!");
    }
  };

  useEffect(() => {
    getPasswords();
  }, []);

  const savePassword = async () => {
    if (
      form.site.length > 3 &&
      form.username.length > 3 &&
      form.password.length > 3
    ) {
      try {
        // If editing an existing password
        if (form.id) {
          await fetch("http://localhost:3000/", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: form.id }),
          });
        }

        const newPassword = { ...form, id: uuidv4() };
        setPassArray([...passArray, newPassword]);

        await fetch("http://localhost:3000/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newPassword),
        });

        toast.success("✅ Password saved!");
        setform({ site: "", username: "", password: "" });
      } catch (error) {
        toast.error("❌ Failed to save password!");
      }
    } else {
      toast.error("❌ Please fill all fields (min 4 characters)");
    }
  };

  const deletePass = async (id) => {
    console.log("Deleting password with id ", id);
    let c = confirm("Do you really want to delete this password?");
    if (c) {
      setPassArray(passArray.filter((item) => item.id !== id));
      try {
        await fetch("http://localhost:3000/", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id }),
        });
        toast.success("🗑️ Password deleted!");
      } catch (error) {
        toast.error("❌ Failed to delete password!");
      }
    }
  };

  const editPass = (id) => {
    setform({ ...passArray.filter((item) => item.id === id)[0], id: id });
    setPassArray(passArray.filter((item) => item.id !== id));
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const copyText = (text) => {
    toast("📋 Copied to clipboard!");
    navigator.clipboard.writeText(text);
  };

  return (
    <>
      <ToastContainer />
      <div className=" mx-auto  text-white ">
        <h1 className=" text-bold text-4xl mb-3 text-center">
          &lt;<span className="font-bold text-green-600">Pass</span>
          <span className="font-bold">Word</span>
          <span className="text-green-600">/&gt;</span>
        </h1>

        <p className="mx-auto text-2xl text-center text-gray-600">
          Your own password manager
        </p>

        <div className="text-black  flex flex-col gap-8 p-4 ">
          <input
            placeholder="Enter Website"
            value={form.site}
            className=" bg-white rounded-full border p-4 py-1 border-green-500 w-full "
            type="text"
            onChange={handleChange}
            name="site"
            id=""
          />
          <div className="flex w-full justify-between gap-8 ">
            <input
              placeholder="Enter Username"
              value={form.username}
              onChange={handleChange}
              className="bg-white rounded-full border p-4 py-1 border-green-500 w-full "
              type="text"
              name="username"
              id=""
            />
            <div className="relative">
              <input
                placeholder="Enter Password"
                value={form.password}
                ref={refPassword}
                onChange={handleChange}
                className="bg-white rounded-full text-black  border p-4 py-1 border-green-500 w-full "
                type="password"
                name="password"
                id=""
              />
              <span
                className="absolute right-[5px] top-[1px] cursor-pointer"
                onClick={showPassword}
              >
                <img
                  className="p-1"
                  width={35}
                  ref={ref}
                  src="eye.png"
                  alt="eye"
                />
              </span>
            </div>
          </div>
          <div className="flex flex-row justify-center">
            <button
              className="flex justify-center items-center border-slate-500 
              border-2 hover:border-3 text-bold text-xl w-fit rounded-full 
             bg-green-600 hover:bg-green-500 text-white 
              hover:text-2xl hover:cursor-pointer py-2 px-3"
              onClick={savePassword}
            >
              <lord-icon
                src="https://cdn.lordicon.com/fgxwhgfp.json"
                trigger="hover"
                colors="primary:#ffffff,secondary:#ffffff"
              ></lord-icon>
              Add Password
            </button>
          </div>
          <div className="passwords text-white">
            <h2 className="text-center font-bold text-3xl py-1">
              <span className="text-green-500">All your Important </span>
              <span>Passwords in One Place 😉</span>
            </h2>

            {passArray.length === 0 && (
              <div className="font bold w-full text-xl text-center flex flex-col items-center">
                <div className="mt-4">
                  <span className="font-bold">😐 No passwords</span> to display
                  at this moment 😐
                </div>
              </div>
            )}
            {passArray.length !== 0 && (
              <div className=" max-h-[170px]  overflow-y-auto">
                <table className="table-auto w-full rounded-md overflow-scroll text-white">
                  <thead className="bg-green-700 cursor-pointer hover:bg-green-600 text-large text-center">
                    <tr>
                      <th className="py-2  border border-black">Site</th>
                      <th className="py-2 border border-black">Username</th>
                      <th className="py-2 border border-black">Password</th>
                      <th className="py-2 border border-black">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-green-100 text-black ">
                    {passArray.map((item) => (
                      <tr key={item.id}>
                        <td className="p-1 border border-black text-center w-32">
                          <a href={item.site} target="_blank">
                            {item.site}
                          </a>
                          <div
                            className="cursor-pointer mr-0"
                            onClick={() => copyText(item.site)}
                          >
                            <img src="copy.png" width={20} alt="copy" />
                          </div>
                        </td>
                        <td className="p-1 border  border-black text-center w-32">
                          <a href={item.username} target="_blank">
                            {item.username}
                          </a>
                        </td>
                        <td className="p-1 border  border-black text-center w-32">
                          <a href={item.password} target="_blank">
                            {item.password}
                          </a>
                        </td>
                        <td className="p-1 border  border-black text-center w-32">
                          <div className="flex justify-center">
                            <div
                              className="cursor-pointer mr-6"
                              onClick={() => editPass(item.id)}
                            >
                              <img src="pencil.png" width={20} alt="edit" />
                            </div>
                            <div
                              className="cursor-pointer"
                              onClick={() => deletePass(item.id)}
                            >
                              <img src="bin.png" width={20} alt="delete" />
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Manager;

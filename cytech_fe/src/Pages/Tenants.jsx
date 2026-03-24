import React, { useEffect, useState } from "react";
import Modal from "../Components/Modal";
import axios from "axios";
import { Hotel } from "lucide-react";
const Tenants = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [tenants, setTenants] = useState([]);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const fetchTenants = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/tenants");
        setTenants(response.data);
      } catch (error) {
        console.error("Error fetching tenants:", error);
      }
    };

    fetchTenants();
  }, []);

  const handleSave = async () => {
    try {
      const payload = { name, slug, description };
      const response = await axios.post(
        "http://localhost:8000/api/tenants",
        payload,
      );

      setTenants((prev) => [...prev, response.data]);

      setModalOpen(false);
      setName("");
      setSlug("");
      setDescription("");
    } catch (error) {
      console.error("Error creating tenant:", error);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between py-5">
        <h1 className="text-3xl font-bold text-gray-600">Tenant Management</h1>
        <button
          className="bg-blue-500 p-2 text-white rounded-xl"
          onClick={() => {
            setModalOpen(true);
          }}
        >
          + New Tenant
        </button>
      </div>

      <div className="grid grid-cols-4 gap-5">
        {tenants.map((row) => (
          <div
            className="bg-white border border-gray-200 shadow-2xl p-5"
            key={row.id}
          >
            <div className="flex items-center justify-between">
              <div className="bg-blue-200 p-2 inline-block rounded-full text-gray-800">
                {" "}
                <Hotel />
              </div>
              <span className="border border-gray-300 text-sm px-2 rounded-xl">
                {row.slug}
              </span>
            </div>
            <h1 className="font-bold text-[18px] uppercase">{row.name}</h1>
            <p className="text-gray-500 text-[15px]">{row.description}</p>
          </div>
        ))}
      </div>
      <Modal
        customStyle={`max-w-xl w-full  
   

  `}
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        title="New Tenant"
        backgroundCustomStyle="bg-black/50 z-50"
      >
        <div>
          <label htmlFor="">
            Name<span className="text-red-500">*</span>
          </label>
          <input
            className="border my-2 outline-none border-gray-200  w-full p-2"
            type="text"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="">Slug</label>
          <input
            className="border my-2 outline-none border-gray-200  w-full p-2"
            type="text"
            onChange={(e) => setSlug(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="">Description</label>
          <textarea
            className="border my-2 outline-none border-gray-200  w-full p-2"
            name=""
            id=""
            cols="30"
            onChange={(e) => {
              setDescription(e.target.value);
            }}
          ></textarea>
        </div>

        <button
          onClick={handleSave}
          className="bg-blue-500 w-full p-2 text-white rounded-xl cursor-pointer"
        >
          Create Tenant
        </button>
      </Modal>
    </div>
  );
};

export default Tenants;

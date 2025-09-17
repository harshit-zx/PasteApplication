import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);

  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Fixed filter logic
  const filterData = pastes.filter((paste) =>
    (paste?.title || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId));
  }

  return (
    <div>
      <input
        className="border rounded-2xl p-3 mt-2 min-w-[600px]"
        type="search"
        value={searchTerm}
        placeholder="Enter title to Search "
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="flex flex-col gap-5 m-5">
        {filterData.length > 0 ? (
          filterData.map((paste) => {
            return (
              <div className="border p-3 rounded-lg shadow" key={paste?._id}>
                <div className="font-bold text-lg">{paste.title}</div>
                <div className="text-sm text-white">{paste.content}</div>
                <div className="flex flex-row gap-4 place-content-evenly mt-2">
                  <button>
                    <a href={`/?pasteId=${paste?._id}`}>Edit</a>
                  </button>
                  <button>
                    <a href={`/pastes/${paste?._id}`}>View</a>
                  </button>
                  <button onClick={() => handleDelete(paste?._id)}>
                    Delete
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content);
                      toast.success("Copied to Clipboard");
                    }}
                  >
                    Copy
                  </button>
                  <button>Share</button>
                </div>
                <div className="text-xs text-gray-500">{paste.createdAt}</div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 mt-5">No pastes found.</p>
        )}
      </div>
    </div>
  );
};

export default Paste;

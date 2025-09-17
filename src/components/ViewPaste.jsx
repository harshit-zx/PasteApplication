import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'




const ViewPaste = () => {

  const {id} = useParams();
  const allpaste = useSelector((state) => state.paste.pastes);

  const paste = allpaste.filter((p) => p._id === id)[0];
  console.log("final paste " , paste)

  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between">
        <input
          className="p-2 rounded-2xl border mt-2 pl-4 w-[60%]"
          type="text"
          placeholder="Enter title here"
          value={paste.title}
          disabled
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* <button onClick={createPaste} className="p-2 rounded-2xl border mt-2">
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button> */}
      </div>
      <div>
        <textarea
          value={paste.content}
          className="border rounded-2xl mt-4 min-w-[500px] p-4"
          placeholder="Enter Content Here"
          disabled
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        ></textarea>
      </div>
    </div>
  )
}

export default ViewPaste

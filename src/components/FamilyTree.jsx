import React from "react";
import PersonNode from "./PersonNode";
import { deletePerson } from "@/api/personAPI";

const FamilyTree = ({ node }) => {

  const handleDelete = async(id) => {
    try {
      const res=await deletePerson(id);
      if(res){
        alert("Deleted successfully!");
        window.location.reload();
      }
    } catch (error) {
      console.log("Error : ",error);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <PersonNode
        person={node}
        onDelete={handleDelete}
      />

      {node?.children && node?.children.length > 0 && (
        <>
          <div className="w-0.5 bg-gray-300 h-6"></div> {/* Vertical line down */}
          <div className="flex justify-center w-full relative">
            <div className={`absolute top-0 h-0.5 bg-gray-700 w-full`}></div>
            {node?.children?.map((child, index) => (
              <div
                key={child?._id}
                className="flex flex-col items-center relative py-7 px-2 w-1/2"
              >
                <div className="w-0.5 bg-gray-600  h-10 absolute top-0"></div>
                <FamilyTree node={child} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default FamilyTree;

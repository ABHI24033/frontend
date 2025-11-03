import React, { useState } from "react";
import AddPersonModal from "./AddPersonModal";
import { Plus, Trash2 } from "lucide-react";

const PersonNode = ({ person, onDelete, isSpouse }) => {
  const [open, setOpen] = useState(false);
  const isFemale = person?.gender === 'female';

  const borderColor = isFemale ? 'border-pink-500' : 'border-blue-500';
  const textColor = isFemale ? 'text-pink-500' : 'text-blue-500';
  const iconBg = isFemale ? 'bg-pink-100' : 'bg-blue-100';

  const onOpen = () => {
    setOpen(true);
  }

  return (
    <div className={`relative bg-white rounded-lg shadow-md border-2 ${borderColor} w-40 p-2 text-center transition-all duration-200 hover:shadow-lg hover:scale-[1.02] flex flex-col items-center`}>
      <div className={`absolute -top-4 left-1/2 -translate-x-1/2 ${iconBg} rounded-full p-1 border-2 ${borderColor}`}>
        <img
          src={person?.gender === 'female' ? "https://api.iconify.design/ph:user-circle-thin.svg?color=%23f97316" : "https://api.iconify.design/ph:user-circle-thin.svg?color=%233b82f6"}
          alt="profile"
          className="w-8 h-8 rounded-full"
        />
      </div>
      <div
        // className="mt-5"
        className={`mt-5 text-center flex-shrink-0 
                ${isSpouse ? 'min-w-[140px]' : 'min-w-[120px]'}
                 transform hover:scale-[1.03] cursor-pointer`}
      >
        <h4 className="font-semibold text-sm truncate">{person?.name}</h4>
        <p className={`text-xs ${textColor}`}>{person?.birthYear}</p>
      </div>
      <div className="flex justify-center mt-2 space-x-2">
        <button
          onClick={() => onDelete(person?._id)}
          className="bg-gray-100 hover:bg-gray-200 p-1 rounded-full text-gray-600 transition-colors"
          title="Edit person"
        >
          <Trash2 className="w-3 h-3" />
        </button>
        <button
          onClick={() => onOpen()}
          className="bg-gray-100 hover:bg-gray-200 p-1 rounded-full text-gray-600 transition-colors"
          title="Add child"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <AddPersonModal
        onClose={() => setOpen(false)}
        open={open}
        // onAddChild={onAddChild}
        parent={person}
      />
    </div>
  );
};

export default PersonNode;
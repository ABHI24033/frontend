import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addChildren, addSpouse } from "../api/personAPI";

export default function AddPersonModal({ open, onClose, parent }) {
  const [form, setForm] = useState({
    name: "",
    birthYear: "",
    gender: "male",
    member: "children"
  });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  console.log(form);


  const handleSubmit = async () => {
    if (form?.member == "spouse") {
      const res = await addSpouse(parent._id, form);
      if (res) {
        onClose();
        window.location.reload();
      } else {
        alert("Something went wrong ! Please try again")
      }
    } else {
      const res = await addChildren(parent._id, form);
      if (res) {
        onClose();
        window.location.reload();
      } else {
        alert("Something went wrong ! Please try again")
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add children Member</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">

          <select
            name="member"
            className="w-full border rounded-md p-2"
            value={form.member}
            onChange={handleChange}
          >
            <option value="children">Children</option>
            <option value="spouse">Spouse</option>
          </select>
          <Input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />
          <Input
            name="birthYear"
            placeholder="Birth Year"
            type="number"
            value={form.birthYear}
            onChange={handleChange}
          />
          <select
            name="gender"
            className="w-full border rounded-md p-2"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <Button onClick={handleSubmit}>Add</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

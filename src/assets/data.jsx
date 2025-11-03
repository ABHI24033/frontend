export const initialTreeData = {
  id: 'root-1', // Using strings for IDs for demonstration
  name: "Abhishek Kumar",
  birthYear: 2003,
  gender: 'male',
  spouse: {
    id: 'parent-1',
    name: "Abhishekk wife", 
    birthYear: 1990,
    gender: 'female',
  },
  children: [
    {
      id: 'parent-1',
      name: "Abhishek Kumar", // Placeholder - real parent data
      birthYear: 1990,
      gender: 'male',
      children: [
        { id: 'grandparent-1', name: "Shanti Devi", birthYear: 1967, gender: 'female', children: [], parents: [] },
        { id: 'grandparent-2', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
        { id: 'grandparent-3', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
        { id: 'grandparent-4', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
        { id: 'grandparent-5', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
        { id: 'grandparent-6', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
        { id: 'grandparent-7', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
        { id: 'grandparent-8', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
        { id: 'grandparent-9', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
        { id: 'grandparent-10', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
      ],
    },
    {
      id: 'parent-2',
      name: "Anjana Devi", // Placeholder - real parent data
      birthYear: 1990,
      gender: 'female',
      children: [
        { id: 'grandparent-1', name: "Mohit Kumar", birthYear: 1967, gender: 'male', children: [], parents: [] },
        { id: 'grandparent-2', name: "Abhishek devi", birthYear: 1977, gender: 'female', children: [], parents: [] },
      ],
    }
  ],
};
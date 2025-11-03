import React, { useEffect, useState } from 'react';
import FamilyTree from './components/FamilyTree';
import { initialTreeData } from './assets/data';
import { fetchFamilyTree } from './api/personAPI';


const App = () => {
  const [data, setData] = useState();
// console.log(data);

  const fetchData = async () => {
    try {
      const res = await fetchFamilyTree();
      console.log(res);
      if (res) {
        setData(res)
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="min-h-screen bg-gray-100 p-4 font-[Inter]">

      <div className="flex min-h-[calc(100vh-120px)]">
        {/* Main Family Tree View */}
        <main className="flex-1 p-4 overflow-auto bg-gray-50 relative">
          <h1 className='font-bold text-center my-6 text-2xl'>Family tree</h1>
          <div className="flex justify-center min-w-max"> {/* min-w-max to prevent shrinking tree */}
            {/* Render the entire tree starting from the root */}
            <FamilyTree node={data} />
          </div>
        </main>
      </div>

    </div>
  );
};

export default App;

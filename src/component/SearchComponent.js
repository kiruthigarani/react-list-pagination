import React, { useState, useEffect } from 'react';

const SearchByParam = () => {
  const [apiresponse, setResponse] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filteredRes, setfilteredRes] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage =5;

  useEffect(() => { getresponse(); }, []);

  const getresponse = async () => {
    const apicall = await fetch('https://jsonplaceholder.typicode.com/users');
    const res = await apicall.json();
    setResponse(res);
    setfilteredRes(res);
  };

  const changeHandler = (e) => {

    const value = e.target.value;
    if(value.trim() === ''){
    setfilteredRes(apiresponse);
    }else{
     const searchres = apiresponse.filter(e =>
      e.name.toLowerCase().includes(inputValue.toLowerCase())
    );
    setfilteredRes(searchres);
    }
   
    setCurrentPage(1);      // start at first page after search
  };

  const totalPages = Math.ceil(filteredRes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pageItems = filteredRes.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={changeHandler}
      />
    

      <table className="grid">
        { 
        pageItems && pageItems.length > 0 ?(
          pageItems.map(v => (
            <tr key={v.id}>
              <td>{v.name}</td>
              <td>{v.email}</td>
            </tr>
          ))
        ) : 
        (
          <tr > no result </tr>
        )
      
      }
      </table>

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => p - 1)}
        >
          Previous
        </button>
        <span>{currentPage} / {totalPages}</span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(p => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default SearchByParam;
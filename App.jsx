// import React, { useState } from 'react';

// const LikeButton = () => {
//   const [isLiked, setIsLiked] = useState(false);

//   return (
//     <button 
//       onClick={() => setIsLiked(!isLiked)} 
      
//     >
//       {isLiked ? '❤️' : '🤍'}
//     </button>
//   );
// };

// export default LikeButton;



import React, { useState, useEffect } from 'react';

function UserData() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json()) 
      .then(data => setUsers(data));   
  }, []); 

  return (
    <div>
      <h2>User List</h2>
       <p>
       
        {users.map(user => (
          <li key={user.id} >
            <p>Name: </p>{user.name} <br />
            <p>Website:</p>{user.website}
          </li>
        ))}
      </p>
      
    </div>
  );
}

export default UserData;
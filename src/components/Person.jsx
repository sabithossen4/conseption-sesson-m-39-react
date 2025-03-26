import React from 'react';
import Age from './age';
const Person = ({name,age}) => {
  return (
    <div>
       <h3 className='m-5 p-3 bg-amber-500 text-black font-bold'>  Name :  {name} 
          <Age age = {age}> </Age>
       </h3>
       
    </div>
  );
};

export default Person;
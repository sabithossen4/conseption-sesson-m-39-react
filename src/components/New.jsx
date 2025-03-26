import React, { Suspense } from 'react';
import { use } from 'react';
import { ErrorBoundary } from "react-error-boundary";

// const fetchPosts = fetch('https://jsonplaceholder.typicode.com/posts')
// .then(res => res.json());

const fetchPostFn = async() =>{
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
};

const New = () => {
  const fetchPosts = fetchPostFn();
  return (
    <div>
      <ErrorBoundary fallback={<h1 className="error">Something Went Wrong </h1>}>
      <Suspense fallback={<h1>Loading.........</h1>}>
      <Posts fetchPosts={fetchPosts}> </Posts>
      </Suspense>
      </ErrorBoundary>
    </div>
  );
};

const Posts = ({ fetchPosts }) => {

  const posts =use(fetchPosts);
  console.log(posts)

  const data = posts.map((post) =>{
    return(
      <div className='border p-5 m-5' key= {post.id}>
        <h3>Title : {post.title}</h3>
        <br />
        <p>Body :  {post.body}</p>
        </div>
    );
  })

  return(
    <div>
      <h2>Posts : {posts.length} </h2>
      {/* {
        posts.map((post) => {
          return(
            <div key= {post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              </div>
          );

          
        })
      } */}
      {data}
    </div>
  );
};

export default New;
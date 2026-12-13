type UserProps ={
    isLoggedIn:boolean;
}

const UserGreeting = ({isLoggedIn}:UserProps) => {
  return (
    <div>
      <p className=" m-4 text-2xl font-bold">Welcome to the website</p>
      <p className="m-4">{isLoggedIn ? <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">Logout</button> : <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Login</button> }</p>
    </div>
  )
}

export default UserGreeting

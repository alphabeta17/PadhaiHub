import { Link } from "react-router-dom"
function Signup() {
  return (
    <section className='flex flex-col'>


      <button className='hover:text-2xl'>
        <Link to='/login'>
          <span>Login</span>
        </Link>
      </button>
    </section>
  );

}

export default Signup

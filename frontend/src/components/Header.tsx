import type { User } from "../types";
interface HeaderProps {
    user : User | null;
    onSignIn: () => void ;
}
export default function Header({user, onSignIn} : HeaderProps) {
    return(
        <header>
          {user ? <>
          <img src={user.photo} alt="profile-photo" width={80} height={80}/>
          <p>UserName: {user.name}</p>
          <p>Email: {user.email} </p>
          <p>Role: {user.role}</p>
          </> : <button onClick={onSignIn}>Sign in With Google</button>}
        </header>
    );
}

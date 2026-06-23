import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function Profiles() {

    const profiles = [1, 2, 3, 4, 5];
    const navigate = useNavigate();

    return (
        <div>
            {
                profiles.map(profile => 
                    <NavLink key={profile} to={`/profiles/${profile}`}
                        className={({isActive}) => {
                            return isActive ? 'text-blue-500' : '';
                        }}>
                        Profile {profile}
                    </NavLink>
                )
            }
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    navigate(-1);
                    }}>
                Click
            </button>
            <Outlet />
        </div>
    );
}
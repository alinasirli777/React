import { useState, useEffect} from "react";
import "./users.css";

export interface UserProps {
    id: number;
    name: string;
    username: string;
    email: string;
    address :{
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        }
    }
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    }
}

export default function Users() {
    const [users, setUsers] = useState<UserProps[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try{
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if (response.ok) {
                    const data = await response.json();
                    setUsers(data);
                }
                else {
                    throw new Error(`${response.status}: ${response.statusText || "Fetch error!"}`);
                }
            }
            catch (error) {
                console.error(error);
            }
            finally {
                setIsLoading(false)
            }
        }
        fetchUsers();
    }, [])

    return (
    <div className="users-container">
        <h1 className="users-title">Users</h1>
        {isLoading 
        ? <p className="users-loading">Loading...</p> 
        : <ul className="users-grid">
            {users.map((user) => (
                <li key={user.id} className="user-card">
                    <h2>{user.name}</h2>
                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>

                    <section className="user-section">
                        <h3>Address</h3>
                        <p><strong>Street:</strong> {user.address.street}</p>
                        <p><strong>Suite:</strong> {user.address.suite}</p>
                        <p><strong>City:</strong> {user.address.city}</p>
                        <p><strong>Zipcode:</strong> {user.address.zipcode}</p>

                        <section className="user-geo">
                            <h4>Geo</h4>
                            <p><strong>Lat:</strong> {user.address.geo.lat}</p>
                            <p><strong>Lng:</strong> {user.address.geo.lng}</p>
                        </section>
                    </section>

                    <p><strong>Phone:</strong> {user.phone}</p>
                    <p><strong>Website:</strong> {user.website}</p>

                    <section className="user-section">
                        <h3>Company</h3>
                        <p><strong>Name:</strong> {user.company.name}</p>
                        <p><strong>CatchPhrase:</strong> {user.company.catchPhrase}</p>
                        <p><strong>Bs:</strong> {user.company.bs}</p>
                    </section>
                </li>
            ))}
        </ul>
        }
    </div>
);
}
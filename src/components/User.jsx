import { Link } from "react-router-dom"

const User = ({ userData }) => {
    return (
        <>
            <h2>{userData.user.name}</h2>
            <h3>added blogs:</h3>
            <ul>
                {userData.blogs.map(blog => 
                    <li>
                        {blog.title}
                    </li>
                )}
            </ul>
        </>
    )

}

const Users = ({ usersData }) => {
    console.log(usersData)
    if(usersData){
    return (
        <table>
            <thead>
                <tr>
                    <td></td>
                    <td><h3>blogs created</h3></td>
                </tr>
            </thead>
            <tbody>
                {usersData.map(userData => 
                    <tr key={userData.user._id}>
                        <td><Link to={`/users/${userData.user._id}`}>{userData.user.name}</Link></td>
                        <td>{userData.blogs.length}</td>
                    </tr>
                )}
            </tbody>
        </table>
    )
    }
}

export { User, Users }
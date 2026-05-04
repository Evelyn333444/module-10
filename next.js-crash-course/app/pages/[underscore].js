//This is not a real file
//This file is just showing how to create a dynamic route in Next.js.
//In Next.js, we can create dynamic routes by using square brackets in the file name.
//For example, if we want to create a dynamic route for a user profile page, we can create a file called [username].js in the pages directory.
//Then, we can access the username parameter in the URL by using the useRouter hook from next/router.

import { useRouter } from 'next/router'

export default function UserProfile() {
    const router = useRouter()
    const { username } = router.query

    return (
        <>
        <h1>User Profile Page</h1>
        <p>Username: {username}</p>
        </>
    )
}

//Now, if we go to /john, we will see the user profile page with the username "john". 
//If we go to /jane, we will see the user profile page with the username "jane".
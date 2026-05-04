export default function Posts() {
    return (
        <>
        <Navbar /> 
        //This keeps the navbar from showing up on the posts page, so we need to import it in this file as well.
        //Basically, the nav shows up on all pages, but we have to import it in each page for it to show up. 
        //We could also put the nav in a layout file and then wrap all of our pages in that layout, 
        //which would make it so we only have to import the nav once.
        <h1>Posts Page</h1>
        </>
    )
}
//import Nav from '../components/Nav'
import '../styles/globals.css'

export default function App({ Component, pageProps }) {
  return (
    <>
      //<Nav />
      <Component {...pageProps} />
    </>
  )
}

//This is the main app component that wraps all of our pages. 
//By putting the nav in this file, we only have to import it once and it will show up on all pages.
//However, since I put a nav in each page, it will show up twice on each page.
//Therefore, I am putting '//' around the nav in this file.
//NOTE: I put //next to the import Nav at the top, because otherwise it will give me an error that Nav is not defined, since I am not using it in this file.
//We can also put other components that we want to show up on all pages in this file as well, such as a footer or a sidebar.
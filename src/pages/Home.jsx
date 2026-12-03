import { useState } from 'react'
import HeroBanner from '../components/HeroBanner'
import Study from '../components/Study'
import Work from '../components/Work'

const Home = () => {
    const [select, setSelect] = useState('Study')
    return (
        <>
            <HeroBanner select={select} handleSelect={setSelect} />
            {select === 'Study' ? <Study /> : <Work />}
        </>
    )
}

export default Home
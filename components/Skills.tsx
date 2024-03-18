import React from 'react'
import SkillsItem from './SkillsItem'
import SkillsLanuguage from './SkillsLanuguage'

const Skills = () => {
  return (
    <div className='pt-[4rem] md:pt-[8rem] pb-[5rem] bg-[#09101a]'>
        <h1 className='heading'>Education  <span className='text-yellow-400'>Experience & Skills</span></h1>
        <div className='w-[80%] mx-auto pt-[4rem] md:pt-[8rem] grid gris-cols-1 md:grid-cols-2 gap-[2rem] items-center '>
            <div>
                <SkillsItem title="BRAC UNIVERSITY" year="2020-2024" descrip='BSc in Computer Science and Engineering. Thesis publication is on process.'/>
                <SkillsItem title="BAF SHAHEEN COLLEGE, DHAKA" year="2017-2019" descrip='GPA 4.92 in HSC(science)'/>
                <SkillsLanuguage skill1="Deep Learning" skill2="Machine Learning" skill3="Image processing" level1="w-[91%]" level2="w-[88%]" level3="w-[80%]"/>
            </div>
            <div>
                <SkillsItem title="Feni Govt. Pilot High School" year="2012-2017" descrip='GPA 5.00 in JSC and SSC(science)'/>
                <SkillsItem title="INTERNSHIP(Banizzik.com)" year="2024(February-May)" descrip='Using typescript, react js and tailwind css for frontend development '/>
                <SkillsLanuguage skill1="React JS" skill2="NEXT JS" skill3="typescript" level1="w-[81%]" level2="w-[78%]" level3="w-[60%]"/>
            </div>

        </div>
    </div>
  )
}

export default Skills
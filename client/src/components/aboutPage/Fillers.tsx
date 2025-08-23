

import { fillers } from '../../constants/fillers.constants'
import { Card } from '../re_usables/cards'

const Fillers = () => {
 

  return (
    <div  className="relative bg-gradient-to-tr from-primary/10 to-primary/30  py-16 px-4 text-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-56 h-56 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      </div>

      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Our Guiding Team
      </h1>
      <p className="text-lg text-gray-600 max-w-xl mx-auto mb-6">
        Our leadership team drives innovation and inspires excellence across all departments.
      </p>
      <p className="text-md text-gray-500 max-w-md mx-auto mb-10">
        Meet the minds behind our success and see how they shape our company's vision.
      </p>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {fillers.map((data) => (
    <Card
      key={data.id}
      name={data.name}
      role={data.role}
      image={data.image}
      bio={data.bio}
      roleShort={data.roleShort}
    />
  ))}
</div>
    </div>
  )
}

export default Fillers

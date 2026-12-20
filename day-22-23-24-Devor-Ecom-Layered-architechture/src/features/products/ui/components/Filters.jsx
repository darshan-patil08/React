
import { Search } from 'lucide-react'
import { useAllCategories } from '../../../../shared/hooks/useProductHooks'


    



const Filters = ({ search, setSearch, category, setCategory }) => {

    const { data = [], isLoading, isError } = useAllCategories();

    if(isLoading){
        return <div>Loading...</div>
    }
    if(isError){
        return <div role="alert" className="text-sm text-red-500">Unable to load categories.</div>
    }




  return (
    
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

      {/* Search Bar - Left */}
      <div className="relative w-full sm:max-w-md">
        <Search
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
          type="search"
          placeholder="Search products..."
         
          className="w-full rounded-xl border border-gray-400 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Category Select - Right */}
      <select
      value={category || ""}
      onChange={(e) => setCategory(e.target.value)}
        className="w-full cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-52"
      >
        <option value="">All Categories</option>

        {data?.map((item) => (
          <option key={item.slug} value={item.slug}>
            {item.name}
          </option>
        ))}
      </select>

    </div>
  )
}

export default Filters
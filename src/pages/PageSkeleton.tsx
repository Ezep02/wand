import { Skeleton } from "../components/common/Skeleton"

const PageSkeleton = () => {
  return (
    <div className="flex flex-1 justify-center items-center h-screen">
      <div>
        <Skeleton />
      </div>
    </div>
  )
}

export default PageSkeleton

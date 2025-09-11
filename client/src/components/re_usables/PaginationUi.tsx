import { useSearchParams } from "react-router-dom"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination"

export function PaginationDemo() {
  const [searchParams, setSearchParams] = useSearchParams()
  const currentPage = Number(searchParams.get("page")) || 1

  const totalPages = 3 

  const handlePageChange = (page: number) => {
    setSearchParams({ page: String(page) })
  }

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={`?page=${currentPage - 1}`}
            onClick={(e) => {
              e.preventDefault()
              if (currentPage > 1) handlePageChange(currentPage - 1)
            }}
          />
        </PaginationItem>

        {[...Array(totalPages)].map((_, i) => {
          const pageNum = i + 1
          return (
            <PaginationItem key={pageNum}>
              <PaginationLink
                href={`?page=${pageNum}`}
                isActive={pageNum === currentPage}
                onClick={(e) => {
                  e.preventDefault()
                  handlePageChange(pageNum)
                }}
              >
                {pageNum}
              </PaginationLink>
            </PaginationItem>
          )
        })}

        {/* <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem> */}

        <PaginationItem>
          <PaginationNext
            href={`?page=${currentPage + 1}`}
            onClick={(e) => {
              e.preventDefault()
              if (currentPage < totalPages) handlePageChange(currentPage + 1)
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

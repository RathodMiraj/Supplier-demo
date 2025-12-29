import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowUpDown, SlidersHorizontal, MoreHorizontal, PlusIcon, Pencil } from "lucide-react"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { PhoneInput } from "react-international-phone"
import "react-international-phone/style.css"
import { Button } from "../components/ui/button"
import { Checkbox } from "../components/ui/checkbox"
import { Pagination } from "../components/ui/pagination"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu"
import { Input } from "../components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet"
import { useNavigate } from "react-router-dom"
import { api } from "../services/ApiServices"

const initialData = [
  {
    id: 1,
    name: "Supplier 1",
    contact_name: "John Doe",
    email_phone: "john.doe@example.com",
    phone: "1234567890",
    address: "123 Main St, City, State",
    notes: "Primary supplier for electronics",
    last_updated: "2021-01-01"
  },
  {
    id: 2,
    name: "Supplier 2",
    contact_name: "Jane Doe",
    email_phone: "jane.doe@example.com",
    phone: "1234567890",
    address: "456 Oak Ave, City, State",
    notes: "Secondary supplier for materials",
    last_updated: "2021-01-01"
  },
  {
    id: 3,
    name: "Supplier 3",
    contact_name: "Jim Doe",
    email_phone: "jim.doe@example.com",
    phone: "1234567890",
    notes: "Tertiary supplier for components",
    last_updated: "2021-01-01"
  }
]

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Supplier name is required")
    .min(2, "Supplier name must be at least 2 characters"),
  contact_name: Yup.string()
    .required("Contact name is required")
    .min(2, "Contact name must be at least 2 characters"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .test("is-valid-phone", "Please enter a valid phone number", (value) => {
      if (!value) return false
      const digitsOnly = value.replace(/\D/g, "")
      return digitsOnly.length >= 10
    }),
  address: Yup.string()
    .required("Address is required")
    .min(10, "Address must be at least 10 characters"),
  notes: Yup.string()
    .required("Notes are required")
    .min(5, "Notes must be at least 5 characters"),
})

export default function Suppliers() {
  const [data, setData] = React.useState([])
  const [sorting, setSorting] = React.useState([])
  const [columnFilters, setColumnFilters] = React.useState([])
  const [columnVisibility, setColumnVisibility] = React.useState({})
  const [rowSelection, setRowSelection] = React.useState({})
  const [isSheetOpen, setIsSheetOpen] = React.useState(false)
  const [editingSupplier, setEditingSupplier] = React.useState(null)
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  })
  const [pageCount, setPageCount] = React.useState(0)
  const [totalCount, setTotalCount] = React.useState(0)
  const [isLoading, setIsLoading] = React.useState(false)
  const fetchingRef = React.useRef(false)

  const navigate = useNavigate()

  React.useEffect(() => {
    if (!isSheetOpen) {
      setEditingSupplier(null)
    }
  }, [isSheetOpen])

  const getInitialValues = () => {
    if (editingSupplier) {
      return {
        name: editingSupplier.name || editingSupplier.supplierName || "",
        contact_name: editingSupplier.contact_name || editingSupplier.contactPerson || "",
        email: editingSupplier.email_phone || editingSupplier.email || "",
        phone: editingSupplier.phone || "",
        address: editingSupplier.address || "",
        notes: editingSupplier.notes || editingSupplier.note || ""
      }
    }
    return {
      name: "",
      contact_name: "",
      email: "",
      phone: "",
      address: "",
      notes: ""
    }
  }

  const getSuppliers = React.useCallback(async () => {
    // Prevent concurrent API calls
    if (fetchingRef.current) {
      return
    }

    let params = {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize
    }

    fetchingRef.current = true
    setIsLoading(true)
    try {
      const response = await api.getSuppliers(params)
      if (response.status === "success" && response.data?.suppliers) {
        const mappedSuppliers = response.data.suppliers.map(supplier => ({
          id: supplier.id,
          name: supplier.supplierName,
          contact_name: supplier.contactPerson,
          email_phone: supplier.email,
          phone: supplier.phone,
          address: supplier.address,
          notes: supplier.note || "",
          last_updated: supplier.updatedAt || "",
          ...supplier 
        }))
        setData(mappedSuppliers)
        
        // Update pagination info from API response
        if (response.data?.pagination) {
          setPageCount(response.data.pagination.pages || 0)
          setTotalCount(response.data.pagination.total || 0)
        }
      }
    } catch (error) {
      console.error("Error fetching suppliers:", error)
    } finally {
      setIsLoading(false)
      fetchingRef.current = false
    }
  }, [pagination.pageIndex, pagination.pageSize])

  React.useEffect(() => {
    getSuppliers()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination.pageIndex, pagination.pageSize])


  const handleEditSupplier = React.useCallback((supplier) => {
    setEditingSupplier(supplier)
    setIsSheetOpen(true)
  }, [])

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      if (editingSupplier) {
        const updateData = {
          id: editingSupplier.id,
          supplierName: values.name,
          contactPerson: values.contact_name,
          email: values.email,
          phone: values.phone,
          address: values.address,
          note: values.notes,
        }
        
        const response = await api.updateSupplier(updateData)
        
        if (response.status === "success") {
          await getSuppliers()
          setIsSheetOpen(false)
          setEditingSupplier(null)
        } else {
          console.error("Update failed:", response)
        }
      } else {
        // Create new supplier
        const newSupplier = {
          supplierName: values.name,
          contactPerson: values.contact_name,
          email: values.email,
          phone: values.phone,
          address: values.address,
          note: values.notes,
        }
        
        const response = await api.createSupplier(newSupplier)
        
        if (response.status === "success") {
          // Refresh the data after create
          await getSuppliers()
          setIsSheetOpen(false)
        } else {
          console.error("Create failed:", response)
        }
      }
    } catch (error) {
      console.error("Error saving supplier:", error)
    } finally {
      setSubmitting(false)
    }
  }

  const columns = React.useMemo(() => [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("name")}</div>
      ),
    },
    {
      accessorKey: "contact_name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Contact Name
            <ArrowUpDown />
          </Button>
        )
      },
      cell: ({ row }) => <div className="lowercase">{row.getValue("contact_name")}</div>,
    },
    {
      accessorKey: "email_phone",
      header: () => <div className="text-start">Email</div>,
      cell: ({ row }) => {
        const email_phone = row.getValue("email_phone")
        return <div className="text-start font-medium">{email_phone}</div>
      },
    },
    {
      accessorKey: "phone",
      header: () => <div className="text-start">Phone</div>,
      cell: ({ row }) => {
        const phone = row.getValue("phone")
        return <div className="text-start font-medium">{phone}</div>
      },
    },
    {
      accessorKey: "last_updated",
      header: () => <div className="text-start">Last Updated</div>,
      cell: ({ row }) => {
        const last_updated = row.getValue("last_updated")
        let formattedDate = ""
        if (last_updated) {
          try {
            formattedDate = new Date(last_updated).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            })
          } catch (e) {
            formattedDate = last_updated
          }
        }
        return <div className="text-start font-medium">{formattedDate}</div>
      },
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const supplier = row.original
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0 text-muted-foreground cursor-pointer">
                <span className="sr-only">Actions</span>
                <Pencil />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate(`/suppliers/${supplier.id}`)}>
                View Supplier
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleEditSupplier(supplier)}>
                Edit Supplier
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ], [navigate, handleEditSupplier])

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: pageCount,
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination,
    },
  })

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Suppliers</h2>

        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button className="ml-auto bg-[#056CF2] text-white">
              <PlusIcon className="w-4 h-4" />
              Add Supplier
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[400px] sm:w-[540px]">
            <SheetHeader>
              <SheetTitle>
                {editingSupplier ? "Edit Supplier" : "Add New Supplier"}
              </SheetTitle>
              <SheetDescription>
                Suppliers you can later select while creating purchase orders.
              </SheetDescription>
            </SheetHeader>
            <Formik
              initialValues={getInitialValues()}
              validationSchema={validationSchema}
              enableReinitialize
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, setFieldValue, values, errors, touched }) => {
                React.useEffect(() => {
                  if (Object.keys(errors).length > 0) {
                    console.log("Form validation errors:", errors)
                  }
                  console.log("Form values:", values)
                }, [errors, values])
                
                return (
                <Form className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Supplier Name <span className="text-red-500">*</span>
                    </label>
                    <Field
                      as={Input}
                      id="name"
                      name="name"
                      placeholder="Enter supplier name"
                      className={`w-full ${errors.name && touched.name ? "border-destructive" : ""}`}
                    />
                    <ErrorMessage name="name" component="div" className="text-sm text-red-500" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact_name" className="text-sm font-medium">
                      Contact Name <span className="text-red-500">*</span>
                    </label>
                    <Field
                      as={Input}
                      id="contact_name"
                      name="contact_name"
                      placeholder="Enter contact name"
                      className={`w-full ${errors.contact_name && touched.contact_name ? "border-destructive" : ""}`}
                    />
                    <ErrorMessage name="contact_name" component="div" className="text-sm text-red-500" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <Field
                      as={Input}
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter email address"
                      className={`w-full ${errors.email && touched.email ? "border-destructive" : ""}`}
                    />
                    <ErrorMessage name="email" component="div" className="text-sm text-red-500" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <div className={`w-full rounded-md border ${errors.phone && touched.phone
                      ? "border-destructive ring-destructive/20 ring-[3px]"
                      : "border-input focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]"
                      }`}>
                      <PhoneInput
                        defaultCountry={values.isoCountryCode || "us"}
                        country={values.isoCountryCode || undefined}
                        value={values.phone}
                        onChange={(phone, country) => {
                          setFieldValue("phone", phone)
                          if (country) {
                            setFieldValue("isoCountryCode", country.iso2)
                            setFieldValue("country_code", `+${country.dialCode}`)
                          }
                        }}
                        className="w-full"
                        inputStyle={{
                          width: "100%",
                          height: "36px",
                          padding: "8px 12px",
                          borderRadius: "0 6px 6px 0",
                          border: "none",
                          fontSize: "14px",
                          backgroundColor: "transparent",
                          outline: "none",
                          boxShadow: "none",
                        }}
                        countrySelectorStyleProps={{
                          style: {
                            height: "36px",
                            borderRadius: "6px 0 0 6px",
                            border: "none",
                          }
                        }}
                      />
                    </div>
                    <ErrorMessage name="phone" component="div" className="text-sm text-red-500" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="address" className="text-sm font-medium">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <Field
                      as="textarea"
                      id="address"
                      name="address"
                      placeholder="Enter address"
                      className={`file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input min-h-[80px] w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] resize-none ${errors.address && touched.address ? "border-destructive" : ""
                        }`}
                      rows={3}
                    />
                    <ErrorMessage name="address" component="div" className="text-sm text-red-500" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="notes" className="text-sm font-medium">
                      Notes <span className="text-red-500">*</span>
                    </label>
                    <Field
                      as="textarea"
                      id="notes"
                      name="notes"
                      placeholder="Enter notes"
                      className={`file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input min-h-[80px] w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] resize-none ${errors.notes && touched.notes ? "border-destructive" : ""
                        }`}
                      rows={3}
                    />
                    <ErrorMessage name="notes" component="div" className="text-sm text-red-500" />
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsSheetOpen(false)
                        setEditingSupplier(null)
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#007bff] text-white"
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? "Submitting..."
                        : editingSupplier
                          ? "Update Supplier"
                          : "Add Supplier"}
                    </Button>
                  </div>
                </Form>
                )
              }}
            </Formik>
          </SheetContent>
        </Sheet>
      </div>
      <div className="flex items-center justify-between py-4">
        <Input
          placeholder="search"
          value={table.getColumn("name")?.getFilterValue() ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <div className="flex items-center gap-2 cursor-pointer border rounded-md p-2">
          <SlidersHorizontal
            className="w-4 h-4 text-muted-foreground"
          />
        </div>
      </div>
      <div className="overflow-hidden rounded-md border relative">
        {isLoading && (
          <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-10">
            <div className="text-sm text-muted-foreground">Loading...</div>
          </div>
        )}
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  {isLoading ? "Loading..." : "No results."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <Pagination
        pageIndex={table.getState().pagination.pageIndex}
        pageSize={table.getState().pagination.pageSize}
        pageCount={pageCount}
        canPreviousPage={table.getCanPreviousPage()}
        canNextPage={table.getCanNextPage()}
        onPageChange={(pageIndex) => {
          table.setPageIndex(pageIndex)
        }}
        onPageSizeChange={(pageSize) => {
          table.setPageSize(pageSize)
          table.setPageIndex(0) // Reset to first page when page size changes
        }}
      />
    </div>
  )
}
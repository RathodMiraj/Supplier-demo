import * as React from "react";
import { 
  Mail, 
  Link as LinkIcon, 
  FileText, 
  MapPin, 
  Phone, 
  Calendar,
  Package,
  ArrowLeft,
  Building2,
  Trash2,
  Pencil
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../components/ui/sheet";
import { Skeleton } from "../components/ui/skeleton";
import { cn } from "../lib/utils";
import noDataIcon from "../assets/noData.png";
import { api } from "../services/ApiServices";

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
      if (!value) return false;
      const digitsOnly = value.replace(/\D/g, "");
      return digitsOnly.length >= 10;
    }),
  address: Yup.string()
    .required("Address is required")
    .min(10, "Address must be at least 10 characters"),
  notes: Yup.string()
    .required("Notes are required")
    .min(5, "Notes must be at least 5 characters"),
});

export default function ViewSupplier() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [supplierData, setSupplierData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [isEditSheetOpen, setIsEditSheetOpen] = React.useState(false);

  const fetchSupplier = React.useCallback(async () => {
    if (!id) {
      setError("Supplier ID is missing");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await api.getSupplier(id);
      
      if (response.status === "success" && response.data) {
        const supplier = response.data;
        setSupplierData({
          id: supplier.id,
          name: supplier.supplierName,
          contactName: supplier.contactPerson,
          email: supplier.email,
          phone: supplier.phone,
          address: supplier.address,
          notes: supplier.note || "",
          lastModified: supplier.updatedAt 
            ? new Date(supplier.updatedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })
            : "",
          linkedItems: 0, // This might come from API later
          file: null // This might come from API later
        });
      } else {
        setError("Failed to fetch supplier details");
      }
    } catch (err) {
      console.error("Error fetching supplier:", err);
      setError("Error loading supplier details");
    } finally {
      setLoading(false);
    }
  }, [id]);

  React.useEffect(() => {
    fetchSupplier();
  }, [fetchSupplier]);

  const handleEditSupplier = () => {
    setIsEditSheetOpen(true);
  };

  const handleArchive = () => {
    console.log("Archive clicked");
  };

  const handleUpdateSupplier = async (values, { setSubmitting }) => {
    try {
      const updateData = {
        id: supplierData.id,
        supplierName: values.name,
        contactPerson: values.contact_name,
        email: values.email,
        phone: values.phone,
        address: values.address,
        note: values.notes,
        isActive: true,
      };
      
      const response = await api.updateSupplier(updateData);
      
      if (response.status === "success") {
        await fetchSupplier();
        setIsEditSheetOpen(false);
      } else {
        console.error("Update failed:", response);
        setError("Failed to update supplier");
      }
    } catch (error) {
      console.error("Error updating supplier:", error);
      setError("Error updating supplier");
    } finally {
      setSubmitting(false);
    }
  };

  const getInitialValues = () => {
    if (supplierData) {
      return {
        name: supplierData.name || "",
        contact_name: supplierData.contactName || "",
        email: supplierData.email || "",
        phone: supplierData.phone || "",
        address: supplierData.address || "",
        notes: supplierData.notes || ""
      };
    }
    return {
      name: "",
      contact_name: "",
      email: "",
      phone: "",
      address: "",
      notes: ""
    };
  };

  if (loading) {
    return (
      <div>
        {/* Header Skeleton */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-md" />
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-7 w-48" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-9 w-32" />
          </div>
        </div>

        {/* Supplier Information Skeleton */}
        <div className="rounded-lg border bg-card p-4 sm:p-6 mb-4">
          <Skeleton className="h-7 w-48 mb-6" />
          
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-5">
              <div>
                <Skeleton className="h-4 w-24 mb-1.5" />
                <Skeleton className="h-5 w-full" />
              </div>
              <div>
                <Skeleton className="h-4 w-16 mb-1.5" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4 rounded" />
                  <Skeleton className="h-5 w-48" />
                </div>
              </div>
              <div>
                <Skeleton className="h-4 w-24 mb-1.5" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4 rounded" />
                  <Skeleton className="h-5 w-16" />
                </div>
              </div>
              <div>
                <Skeleton className="h-4 w-28 mb-1.5" />
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Skeleton className="h-4 w-4 rounded mt-0.5" />
                    <Skeleton className="h-5 w-full" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <Skeleton className="h-4 w-20 mb-1.5" />
                <div className="flex items-start gap-2">
                  <Skeleton className="h-4 w-4 rounded mt-0.5" />
                  <Skeleton className="h-5 w-full" />
                </div>
              </div>
              <div>
                <Skeleton className="h-4 w-16 mb-1.5" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4 rounded" />
                  <Skeleton className="h-5 w-32" />
                </div>
              </div>
              <div>
                <Skeleton className="h-4 w-28 mb-1.5" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4 rounded" />
                  <Skeleton className="h-5 w-36" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Linked Inventory Items Skeleton */}
        <div className="rounded-lg border bg-card p-4 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-7 w-48" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-9 w-28" />
            </div>
          </div>
          <div className="flex flex-col items-center justify-center py-12">
            <Skeleton className="w-[170px] h-[150px] rounded-md mb-4" />
            <Skeleton className="h-5 w-64 mb-4" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !supplierData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <p className="text-destructive mb-4">{error || "Supplier not found"}</p>
        <Button onClick={() => navigate("/suppliers")} variant="outline">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Suppliers
        </Button>
      </div>
    );
  }

  const linkedItemsCount = supplierData.linkedItems || 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="hover:bg-accent"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Building2 className="h-5 w-5 text-muted-foreground" />
          <h1 className="text-xl font-semibold text-foreground">
            {supplierData.name}
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleArchive}
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Archive
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleEditSupplier}
            className="gap-2 bg-[#056CF2] text-white hover:bg-[#056CF2]/90"
          >
            <Pencil className="h-4 w-4" />
            Edit Supplier
          </Button>
        </div>
      </div>

      {/* Edit Supplier Sheet */}
      <Sheet open={isEditSheetOpen} onOpenChange={setIsEditSheetOpen}>
        <SheetContent side="right" className="w-[400px] sm:w-[540px]">
          <SheetHeader>
            <SheetTitle>Edit Supplier</SheetTitle>
            <SheetDescription>
              Update supplier information below.
            </SheetDescription>
          </SheetHeader>
          <Formik
            initialValues={getInitialValues()}
            validationSchema={validationSchema}
            enableReinitialize
            onSubmit={handleUpdateSupplier}
          >
            {({ isSubmitting, setFieldValue, values, errors, touched }) => (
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
                        setFieldValue("phone", phone);
                        if (country) {
                          setFieldValue("isoCountryCode", country.iso2);
                          setFieldValue("country_code", `+${country.dialCode}`);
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
                    onClick={() => setIsEditSheetOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-[#007bff] text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Updating..." : "Update Supplier"}
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </SheetContent>
      </Sheet>
      {/* Supplier Information Section */}
      <div className="rounded-lg border bg-card p-4 sm:p-6 mb-4">
        <h2 className="mb-6 text-xl font-semibold text-foreground">
          Supplier Information
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Contact Name
              </label>
              <p className="text-base text-foreground">{supplierData.contactName}</p>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Email
              </label>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a 
                  href={`mailto:${supplierData.email}`}
                  className="text-base text-foreground hover:underline"
                >
                  {supplierData.email}
                </a>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Linked Items
              </label>
              <div className="flex items-center gap-2">
                <LinkIcon className="h-4 w-4 text-muted-foreground" />
                <p className="text-base text-foreground">{supplierData.linkedItems}</p>
              </div>
            </div>

            {/* Notes & Files */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Notes & Files
              </label>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <p className="text-base text-foreground">{supplierData.notes || "No notes available"}</p>
                </div>
                {supplierData.file && (
                  <a 
                    href="#" 
                    className="ml-6 text-sm text-primary hover:underline"
                  >
                    {supplierData.file}
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            {/* Address */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Address
              </label>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <p className="text-base text-foreground">{supplierData.address}</p>
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Phone
              </label>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a 
                  href={`tel:${supplierData.phone.replace(/\s/g, '')}`}
                  className="text-base text-foreground hover:underline"
                >
                  {supplierData.phone}
                </a>
              </div>
            </div>

            {/* Last Modified */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Last Modified
              </label>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <p className="text-base text-foreground">{supplierData.lastModified}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Linked Inventory Items Section */}
      <div className="rounded-lg border bg-card p-4 sm:p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">
            Linked Inventory Items
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {linkedItemsCount} {linkedItemsCount === 1 ? 'Item' : 'Items'}
            </span>
            <Button 
              variant="outline" 
              size="sm"
              className="gap-2"
            >
              <LinkIcon className="h-4 w-4" />
              Link Item
            </Button>
          </div>
        </div>

        {/* Empty State */}
        {linkedItemsCount === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <img src={noDataIcon} alt="No Data" className="w-[170px] h-[150px] object-contain" />
            
            <p className="mb-4 text-base text-muted-foreground">
              No item linked to this supplier yet
            </p>
            
            <Button variant="outline" className="gap-2 bg-[#056CF2] text-white hover:bg-[#056CF2]/90"> 
              <LinkIcon className="h-4 w-4" />
              Link Item
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
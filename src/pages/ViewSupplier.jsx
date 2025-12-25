import { 
  Mail, 
  Link as LinkIcon, 
  FileText, 
  MapPin, 
  Phone, 
  Calendar,
  Package
} from "lucide-react";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

export default function ViewSupplier() {
  // Sample data - replace with actual data from props/state/API
  const supplierData = {
    contactName: "Rachel Green",
    email: "rgreen@accessoriesplus.com",
    linkedItems: 10,
    notes: "Quick turnaround on small accessories and cables.",
    file: "Name.pdf",
    address: "456 Market St, Boston, MA 02101",
    phone: "+1 (555) 567-8901",
    lastModified: "Dec 17, 2025"
  };

  const linkedItemsCount = 0;

  return (
    <div className="w-full space-y-6 p-4 sm:p-6">
      {/* Supplier Information Section */}
      <div className="rounded-lg border bg-card p-4 sm:p-6">
        <h2 className="mb-6 text-xl font-semibold text-foreground">
          Supplier Information
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-5">
            {/* Contact Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Contact Name
              </label>
              <p className="text-base text-foreground">{supplierData.contactName}</p>
            </div>

            {/* Email */}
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

            {/* Linked Items */}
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
                  <p className="text-base text-foreground">{supplierData.notes}</p>
                </div>
                <a 
                  href="#" 
                  className="ml-6 text-sm text-primary hover:underline"
                >
                  {supplierData.file}
                </a>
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
            {/* Box Illustration */}
            <div className="relative mb-6">
              <div className="relative">
                {/* Box */}
                <div className="h-24 w-32 rounded border-2 border-muted bg-muted/30">
                  {/* Box flaps */}
                  <div className="absolute -top-2 left-0 h-4 w-8 rounded-t border-2 border-muted bg-muted/30"></div>
                  <div className="absolute -top-2 right-0 h-4 w-8 rounded-t border-2 border-muted bg-muted/30"></div>
                </div>
                {/* Stars/Sparkles */}
                <div className="absolute -top-1 -right-2 h-2 w-2 rounded-full bg-primary/60"></div>
                <div className="absolute top-2 -left-3 h-1.5 w-1.5 rounded-full bg-primary/40"></div>
                <div className="absolute -bottom-1 left-4 h-1.5 w-1.5 rounded-full bg-primary/50"></div>
                <div className="absolute bottom-2 -right-1 h-1 w-1 rounded-full bg-primary/60"></div>
              </div>
            </div>
            
            <p className="mb-4 text-base text-muted-foreground">
              No item linked to this supplier yet
            </p>
            
            <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <LinkIcon className="h-4 w-4" />
              Link Item
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
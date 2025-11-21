"use client";

import { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Edit2, Trash2, Eye } from "lucide-react";
import { useState } from "react";
import { DeleteConfirmationModal } from "./delete-confirmation-modal";

interface ProductTableProps {
  products: Product[];
  onDelete: (id: string) => void;
}

export function ProductTable({ products, onDelete }: ProductTableProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    productId?: string;
    productTitle?: string;
  }>({
    isOpen: false,
  });

  const handleDeleteClick = (id: string, title: string) => {
    setDeleteConfirm({ isOpen: true, productId: id, productTitle: title });
  };

  const handleConfirmDelete = async () => {
    if (deleteConfirm.productId) {
      onDelete(deleteConfirm.productId);
      setDeleteConfirm({ isOpen: false });
    }
  };

  return (
    <>
      <Card className="overflow-hidden border border-border/50">
        <div className="overflow-x-auto max-h-[calc(100vh-30vh)]">
          <table className="w-full">
            <thead className="bg-white sticky top-0 z-10">
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Product
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Inventory
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Gender
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {products.map((product) => (
                <tr
                  key={product._id}
                  className="hover:bg-muted/40 transition-colors duration-150"
                  onMouseEnter={() => setHoveredId(product._id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.title}
                        className="w-10 h-10 rounded-md object-cover border border-border/30"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-foreground truncate">
                          {product.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {product.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground capitalize">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-foreground">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        product.inventory > 50
                          ? "bg-green-500/10 text-green-700 dark:text-green-400"
                          : product.inventory > 0
                          ? "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                          : "bg-red-500/10 text-red-700 dark:text-red-400"
                      }`}
                    >
                      {product.inventory}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground capitalize">
                    {product.gender}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="group relative">
                      <div className="flex items-center justify-end gap-2 opacity-100 group-hover:opacity-100 transition-opacity">
                        <Link href={`/products/${product._id}`}>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 hover:bg-muted"
                            title="View details"
                          >
                            <Eye
                              size={16}
                              className="text-muted-foreground hover:text-foreground"
                            />
                          </Button>
                        </Link>
                        <Link href={`/products/${product._id}/edit`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 size={16} />
                          </Button>
                        </Link>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() =>
                            handleDeleteClick(product._id, product.title)
                          }
                          title="Delete product"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No products found. Create your first product to get started.
            </p>
          </div>
        )}
      </Card>

      <DeleteConfirmationModal
        isOpen={deleteConfirm.isOpen}
        productTitle={deleteConfirm.productTitle || ""}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false })}
      />
    </>
  );
}

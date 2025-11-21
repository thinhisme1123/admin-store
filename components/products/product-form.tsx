"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product, CreateProductInput } from "@/lib/types";
import { productService } from "@/lib/product-service";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Plus, X, ImageIcon } from "lucide-react";
import { toast } from "react-toastify";

interface ProductFormProps {
  product?: Product;
  isEditing?: boolean;
}

const GENDERS = ["men", "women", "unisex"] as const;
const CATEGORIES = [
  "tops",
  "bottoms",
  "outerwear",
  "accessories",
  "shoes",
] as const;
const SIZES = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "28",
  "30",
  "32",
  "34",
  "36",
  "38",
];
const COLORS = [
  "black",
  "white",
  "navy",
  "gray",
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "pink",
  "indigo",
  "light-wash",
];

export function ProductForm({ product, isEditing }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreateProductInput>({
    title: product?.title || "",
    slug: product?.slug || "",
    price: product?.price || 0,
    compareAtPrice: product?.compareAtPrice || null,
    images: product?.images || [],
    colors: product?.colors || [],
    sizes: product?.sizes || [],
    description: product?.description || "",
    tags: product?.tags || [],
    inventory: product?.inventory || 0,
    category: product?.category || "tops",
    gender: product?.gender || "unisex",
  });

  const [selectedSizes, setSelectedSizes] = useState<string[]>(formData.sizes);
  const [selectedColors, setSelectedColors] = useState<string[]>(
    formData.colors
  );
  const [tagInput, setTagInput] = useState("");
  const [imageInput, setImageInput] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSizeToggle = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
    setFormData((prev) => ({
      ...prev,
      sizes: selectedSizes.includes(size)
        ? selectedSizes.filter((s) => s !== size)
        : [...selectedSizes, size],
    }));
  };

  const handleColorToggle = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
    setFormData((prev) => ({
      ...prev,
      colors: selectedColors.includes(color)
        ? selectedColors.filter((c) => c !== color)
        : [...selectedColors, color],
    }));
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  const handleAddImage = () => {
    if (imageInput.trim() && !formData.images.includes(imageInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, imageInput.trim()],
      }));
      setImageInput("");
    }
  };

  const handleRemoveImage = (image: string) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((img) => img !== image),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const updatedFormData = {
        ...formData,
        sizes: selectedSizes,
        colors: selectedColors,
      };

      if (isEditing && product) {
        const result = await productService.update(
          product._id,
          updatedFormData
        );
        console.log(result);

        toast.success("Update Thanh Cong");
        router.push(`/products/${product._id}`);
      } else {
        await productService.create(updatedFormData);
        toast.success("Create Thanh Cong");
        router.push("/products");
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <Card className="p-6 border border-border/30 shadow-sm hover:shadow-md transition-shadow">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-8 w-1 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
          <h2 className="text-xl font-semibold text-foreground">
            Basic Information
          </h2>
        </div>
        <div className="space-y-5">
          <div className="group">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Product Title
            </label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="Enter your product name"
              className="bg-background/50 border border-border/40 focus:border-primary/50 transition-colors h-11"
            />
            <p className="text-xs text-muted-foreground mt-1.5">
              Give your product a clear, descriptive name
            </p>
          </div>
          <div className="group">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Product Slug
            </label>
            <Input
              name="slug"
              value={formData.slug}
              onChange={handleInputChange}
              required
              placeholder="product-name-slug"
              className="bg-background/50 border border-border/40 focus:border-primary/50 transition-colors h-11"
            />
            <p className="text-xs text-muted-foreground mt-1.5">
              URL-friendly identifier (lowercase, hyphens)
            </p>
          </div>
          <div className="group">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Description
            </label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              placeholder="Describe your product in detail. Include materials, fit, care instructions, and unique features."
              rows={5}
              className="bg-background/50 border border-border/40 focus:border-primary/50 transition-colors resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1.5">
              {formData.description.length}/500 characters
            </p>
          </div>
        </div>
      </Card>

      {/* Images */}
      <Card className="p-6 border border-border/30 shadow-sm hover:shadow-md transition-shadow">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-8 w-1 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
          <h2 className="text-xl font-semibold text-foreground">
            Product Images
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={imageInput}
              onChange={(e) => setImageInput(e.target.value)}
              onKeyPress={(e) =>
                e.key === "Enter" && (e.preventDefault(), handleAddImage())
              }
              placeholder="Paste image URL here..."
              className="bg-background/50 border border-border/40 focus:border-primary/50 transition-colors h-11"
            />
            <Button
              type="button"
              onClick={handleAddImage}
              className="gap-2 px-4"
            >
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>

          {formData.images.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {formData.images.map((image, idx) => (
                <div
                  key={idx}
                  className="group relative bg-muted/40 rounded-lg overflow-hidden border border-border/40 aspect-square flex items-center justify-center hover:border-primary/50 transition-colors"
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Product ${idx + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(image)}
                    className="absolute top-2 right-2 p-1.5 bg-destructive/90 hover:bg-destructive text-destructive-foreground rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="border-2 border-dashed border-border/40 rounded-lg p-8 flex flex-col items-center justify-center bg-muted/20 hover:border-primary/50 transition-colors">
              <ImageIcon className="w-10 h-10 text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground text-center">
                No images added yet
              </p>
              <p className="text-xs text-muted-foreground text-center mt-1">
                Add image URLs to display your products
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Pricing */}
      <Card className="p-6 border border-border/30 shadow-sm hover:shadow-md transition-shadow">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-8 w-1 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
          <h2 className="text-xl font-semibold text-foreground">Pricing</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="group">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                $
              </span>
              <Input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                required
                step="0.01"
                placeholder="0.00"
                className="bg-background/50 border border-border/40 focus:border-primary/50 transition-colors h-11 pl-8"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">
              Selling price
            </p>
          </div>
          <div className="group">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Compare at Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                $
              </span>
              <Input
                type="number"
                name="compareAtPrice"
                value={formData.compareAtPrice || ""}
                onChange={handleInputChange}
                step="0.01"
                placeholder="0.00"
                className="bg-background/50 border border-border/40 focus:border-primary/50 transition-colors h-11 pl-8"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">
              Original price (optional)
            </p>
          </div>
        </div>
      </Card>

      {/* Inventory & Category */}
      <Card className="p-6 border border-border/30 shadow-sm hover:shadow-md transition-shadow">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-8 w-1 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
          <h2 className="text-xl font-semibold text-foreground">
            Inventory & Category
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="group">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Stock Quantity
            </label>
            <Input
              type="number"
              name="inventory"
              value={formData.inventory}
              onChange={handleInputChange}
              required
              placeholder="0"
              className="bg-background/50 border border-border/40 focus:border-primary/50 transition-colors h-11"
            />
            <p className="text-xs text-muted-foreground mt-1.5">
              Available units
            </p>
          </div>
          <div className="group">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 rounded-md border border-border/40 bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors h-11"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
            <p className="text-xs text-muted-foreground mt-1.5">Product type</p>
          </div>
          <div className="group">
            <label className="block text-sm font-semibold text-foreground mb-2">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              className="w-full px-3 py-2.5 rounded-md border border-border/40 bg-background/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-colors h-11"
            >
              {GENDERS.map((gender) => (
                <option key={gender} value={gender}>
                  {gender.charAt(0).toUpperCase() + gender.slice(1)}
                </option>
              ))}
            </select>
            <p className="text-xs text-muted-foreground mt-1.5">
              Target audience
            </p>
          </div>
        </div>
      </Card>

      {/* Sizes */}
      <Card className="p-6 border border-border/30 shadow-sm hover:shadow-md transition-shadow">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-8 w-1 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
          <h2 className="text-xl font-semibold text-foreground">
            Available Sizes
          </h2>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5">
          {SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => handleSizeToggle(size)}
              className={`px-3 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                selectedSizes.includes(size)
                  ? "bg-primary text-primary-foreground shadow-md ring-2 ring-primary/30"
                  : "bg-muted/50 text-foreground hover:bg-muted/70 border border-border/40"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </Card>

      {/* Colors */}
      <Card className="p-6 border border-border/30 shadow-sm hover:shadow-md transition-shadow">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-8 w-1 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
          <h2 className="text-xl font-semibold text-foreground">
            Available Colors
          </h2>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5">
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => handleColorToggle(color)}
              className={`px-3 py-3 rounded-lg text-sm font-semibold transition-all duration-200 capitalize ${
                selectedColors.includes(color)
                  ? "bg-primary text-primary-foreground shadow-md ring-2 ring-primary/30"
                  : "bg-muted/50 text-foreground hover:bg-muted/70 border border-border/40"
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </Card>

      {/* Tags */}
      <Card className="p-6 border border-border/30 shadow-sm hover:shadow-md transition-shadow">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-8 w-1 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
          <h2 className="text-xl font-semibold text-foreground">
            Product Tags
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) =>
                e.key === "Enter" && (e.preventDefault(), handleAddTag())
              }
              placeholder="Add tags for search and organization..."
              className="bg-background/50 border border-border/40 focus:border-primary/50 transition-colors h-11"
            />
            <Button type="button" onClick={handleAddTag} className="gap-2 px-4">
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>
          {formData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2.5">
              {formData.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-primary/10 hover:bg-primary/15 text-primary px-3 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors border border-primary/20"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-primary/70 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Form Actions */}
      <div className="flex gap-3 justify-end pt-6 border-t border-border/20">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={loading}
          className="px-6"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
          className="min-w-[140px] gap-2"
        >
          {loading ? (
            <>
              <span className="animate-spin">⏳</span>
              Saving...
            </>
          ) : (
            <>{isEditing ? "Update Product" : "Create Product"}</>
          )}
        </Button>
      </div>
    </form>
  );
}


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { getProductById, products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Star, Heart, ChevronRight, Download, ShoppingCart, Play } from "lucide-react";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : null;

  const [selectedMedia, setSelectedMedia] = useState<{ type: "image" | "video"; index: number }>({
    type: "image",
    index: 0,
  });

  if (!product) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product not found</h1>
            <Link to="/">
              <Button>Go Home</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // normal images + 1 video (if available)
  const images = product.images || [product.image, product.image, product.image];
  const videos = product.videos || [];
  const media = [
    ...images.map((src) => ({ type: "image", src })),
    ...videos.map((src) => ({ type: "video", src })),
  ];

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleInquiry = () => toast.success("Inquiry form opened! We'll contact you soon.");
  const handleDownloadCatalog = () =>
    product.catalogPdf
      ? toast.success("Catalog download started!")
      : toast.info("Catalog not available for this product.");

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/category/${product.category}`} className="hover:text-primary capitalize">
            {product.category}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">{product.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="bg-card">
          <div className="grid grid-cols-1 lg:grid-cols-[100px_minmax(400px,600px)_1fr] gap-6 p-6">
            {/* Thumbnails */}
            <div className="lg:sticky lg:top-20 h-fit flex lg:flex-col gap-3 justify-center">
              {media.map((m, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedMedia({ type: m.type, index })}
                  className={`flex-shrink-0 w-16 h-16 border-2 rounded-sm overflow-hidden bg-background relative ${
                    selectedMedia.index === index ? "border-primary" : "border-border"
                  }`}
                >
                  {m.type === "image" ? (
                    <img
                      src={m.src}
                      alt={`View ${index + 1}`}
                      className="w-full h-full object-contain p-1"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full bg-black/10">
                      <Play className="w-6 h-6 text-primary" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Main Image / Video */}
            <div className="lg:sticky lg:top-20 h-fit">
              <div className="relative">
                {/* Wishlist */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 rounded-full bg-background/80 hover:bg-background z-10"
                  onClick={() => toast.success("Added to wishlist!")}
                >
                  <Heart className="w-5 h-5" />
                </Button>

                <div className="flex items-center justify-center bg-background rounded-sm border p-4">
                  {media[selectedMedia.index].type === "image" ? (
                    <img
                      src={media[selectedMedia.index].src}
                      alt={product.name}
                      className="object-contain rounded-md w-full"
                      style={{ maxHeight: "70vh", maxWidth: "100%" }}
                    />
                  ) : (
                    <iframe
                      src={media[selectedMedia.index].src}
                      title="Product Video"
                      className="w-full h-[70vh] rounded-md"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full">
                  <Button
                    size="lg"
                    className="w-full sm:flex-1 bg-[#ff9f00] hover:bg-[#ff9f00]/90 text-white font-semibold shadow-md h-12 flex items-center justify-center gap-2"
                    onClick={handleInquiry}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    ENQUIRY NOW
                  </Button>

                  <Button
                    size="lg"
                    className="w-full sm:flex-1 bg-[#fb641b] hover:bg-[#fb641b]/90 text-white font-semibold shadow-md h-12 flex items-center justify-center gap-2"
                    onClick={handleDownloadCatalog}
                    disabled={!product.catalogPdf}
                  >
                    <Download className="w-5 h-5" />
                    CATALOG
                  </Button>
                </div>
              </div>
            </div>

            {/* Product Details (unchanged) */}
               <div className="space-y-4">
              {/* Product Name */}
              <div>
                <div className="text-sm text-muted-foreground mb-1">{product.brand}</div>
                <h1 className="text-lg font-medium text-foreground mb-2">{product.name}</h1>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-0.5 rounded-sm text-sm font-semibold">
                    <span>{product.rating}</span>
                    <Star className="w-3 h-3 fill-white" />
                  </div>
                  <span className="text-sm text-muted-foreground font-semibold">
                    {product.reviews.toLocaleString()} Ratings & Reviews
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div className="border-t pt-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">Highlights</h3>
                <ul className="space-y-2">
                  {product.features.slice(0, 4).map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Payment Options */}
              <div className="border-t pt-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">Easy Payment Options</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                    <span>EMI starting from ₹405/month</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                    <span>Cash on Delivery</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                    <span>Net banking & Credit/ Debit/ ATM card</span>
                  </li>
                </ul>
              </div>

              {/* Seller */}
              <div className="border-t pt-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">Seller</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm text-blue-600 font-semibold">{product.brand} Retail</span>
                  <div className="flex items-center gap-1 bg-green-600 text-white px-1.5 py-0.5 rounded-sm text-xs font-semibold">
                    <span>4.2</span>
                    <Star className="w-2.5 h-2.5 fill-white" />
                  </div>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                    <span>7 Days Brand Support</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                    <span>GST invoice available</span>
                  </li>
                </ul>
              </div>

              {/* Description */}
              <div className="border-t pt-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">Description</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{product.description} The Daikin 5 Star Split Inverter AC is designed to deliver powerful and efficient cooling for your home or office while keeping energy consumption to a minimum. With its 5 Star BEE energy rating, this air conditioner ensures maximum savings on your electricity bills without compromising on performance. Its advanced inverter compressor technology automatically adjusts power according to the room temperature, providing consistent cooling and whisper-quiet operation. The Coanda airflow technology ensures uniform air distribution so that every corner of your room feels equally cool and comfortable. Built with a durable copper condenser coil, the AC offers faster heat transfer and long-lasting reliability even under tough weather conditions.

The Power Chill Operation enables instant cooling during extreme heat, while the Econo mode helps reduce power consumption during low voltage situations. It also features a PM 2.5 air filter that removes fine dust and harmful particles, ensuring you breathe clean and fresh air. The R32 eco-friendly refrigerant makes this AC safer for the environment while maintaining high cooling efficiency. With stabilizer-free operation, it protects itself from voltage fluctuations, providing hassle-free performance. Its sleek and stylish design enhances the beauty of your interiors, making it a perfect blend of aesthetics and technology.

The Daikin 5 Star Split Inverter AC also comes with self-diagnosis technology, which displays error codes for easy troubleshooting. The hydrophilic fin coating prevents corrosion and improves the unit’s durability, even in humid conditions. Designed for comfort, it operates at low noise levels, ensuring peaceful sleep and quiet workspaces. The easy-to-clean filters make maintenance simple and convenient. Overall, the Daikin 5 Star Split Inverter AC combines smart features, energy efficiency, and long-lasting performance, making it one of the best choices for reliable and comfortable cooling all year round.</p>
              </div>

              {/* Product Video */}
              {/* {product.videos && product.videos.length > 0 && (
                <div className="border-t pt-4">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Product Video</h3>
                  <div className="rounded-sm overflow-hidden aspect-video bg-muted">
                    <iframe
                      src={product.videos[0]}
                      title="Product Video"
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )} */}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Similar Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;


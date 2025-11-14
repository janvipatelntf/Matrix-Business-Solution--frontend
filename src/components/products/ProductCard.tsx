// import { Link } from "react-router-dom";
// import { Star, Download } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Product } from "@/data/products";
// import  {Tooltip, TooltipContent, TooltipTrigger} from "@/components/ui/tooltip";


// interface ProductCardProps {
//   product: Product;
// }

// export const ProductCard = ({ product }: ProductCardProps) => {
//   return (
//     <Link
//       to={`/product/${product.id}`}
//       className="glass-card rounded-xl overflow-hidden hover-glow group"
//     >
//       <div className="relative aspect-square overflow-hidden bg-white">
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//         />
//       </div>
      
//       <div className="p-4">
//         <div className="text-sm text-muted-foreground mb-1">{product.brand}</div>
//         <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-secondary transition-colors">
//           {product.name}
//         </h3>
        
//         <div className="flex items-center gap-2 mb-3">
//           <div className="flex items-center gap-1">
//             <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
//             <span className="text-sm font-medium">{product.rating}</span>
//           </div>
//           <span className="text-sm text-muted-foreground">
//             ({product.reviews})
//           </span>
//         </div>

//         <div className="flex gap-2">
//           <Button className="flex-1" variant="default" asChild>
//             <Link to="/inquiry">Enquiry Now</Link>
//           </Button>
//           {product.catalogPdf && (
//             <Button 
//             data-tooltip-id="my-tooltip"
//             data-tooltip-content="Click to save changes"
//               variant="outline" 
//               size="icon"
//               asChild
//               onClick={(e) => e.stopPropagation()}
//             >
//               <a href={product.catalogPdf} download>
//                 <Download className="w-4 h-4" />
//               </a>
//             </Button>
            
//           )}
//            <Tooltip id="my-tooltip" />
//         </div>
        
//       </div>
      
//     </Link>
//   );
// };


import { Link } from "react-router-dom";
import { Star, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/data/products";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className="glass-card rounded-xl overflow-hidden hover-glow group"
    >
      <div className="relative aspect-square overflow-hidden bg-white">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-4">
        <div className="text-sm text-muted-foreground mb-1">{product.brand}</div>
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-secondary transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            ({product.reviews})
          </span>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1" variant="default" asChild>
            <Link to="/inquiry">Enquiry Now</Link>
          </Button>

          {product.catalogPdf && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a href={product.catalogPdf} download>
                      <Download className="w-4 h-4" />
                    </a>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Catalog </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      </div>
    </Link>
  );
};

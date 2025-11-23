'use client'
import { Button } from "@/components/ui/button";


export function PlanActions({btntext1,btntext2}) {

  const handleWhatsAppClick = () => {
    // WhatsApp message with your business info
    const message = "Hello Bhatnagar Services! I'm interested in your insurance services. Please provide more information.";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919350135876?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="flex flex-wrap gap-4 pt-4">
      <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-full" onClick={handleWhatsAppClick}>
        {btntext1}
      </Button>

      <Button size="lg" variant="outline" className="flex items-center py-6 gap-2 bg-white text-black hover:bg-gray-200 rounded-full" onClick>
        {btntext2}
      </Button>
    </div>
  );
}

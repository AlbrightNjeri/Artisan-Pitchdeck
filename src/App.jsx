// This file should be named wooden_utensils_pitch.jsx
// Save this file with a .jsx extension instead of .html
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Leaf, TrendingUp, Target, DollarSign, Users, ShoppingBag, Award, Rocket } from 'lucide-react';

const PitchDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Premium Handcrafted Wooden Kitchenware",
      subtitle: "Redefining Kitchen Aesthetics in Kenya",
      icon: Leaf,
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
              <Leaf className="w-16 h-16 text-green-700" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Where Function Meets Art</h3>
            <p className="text-lg text-gray-600">Nature-inspired wooden utensils for the modern Kenyan home</p>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-amber-50 p-4 rounded-lg text-center">
              <p className="font-semibold text-amber-900">Premium Wood</p>
              <p className="text-sm text-amber-700">Mango, Mvule, Teak</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <p className="font-semibold text-green-900">Unique Designs</p>
              <p className="text-sm text-green-700">Leaf & Botanical</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <p className="font-semibold text-blue-900">Sustainable</p>
              <p className="text-sm text-blue-700">Ethical Sourcing</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "The Problem",
      subtitle: "A Gap in Kenya's Premium Kitchenware Market",
      icon: Target,
      content: (
        <div className="space-y-4">
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <h4 className="font-bold text-red-900 mb-2">Generic Mass-Produced Options</h4>
            <p className="text-red-800">Most wooden kitchenware is low-quality bamboo with no design identity</p>
          </div>
          <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
            <h4 className="font-bold text-orange-900 mb-2">Inconsistent Artisan Quality</h4>
            <p className="text-orange-800">Local artisans lack branding, consistency, and market reach</p>
          </div>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
            <h4 className="font-bold text-yellow-900 mb-2">No Premium Local Brand</h4>
            <p className="text-yellow-800">Growing middle class demands aesthetic, durable kitchen products</p>
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-center text-blue-900 font-semibold">
              → Kenya's kitchenware market worth KES 11.4M+ (2025) with 12.3% annual growth in wooden imports
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Our Solution",
      subtitle: "Premium Meets Purpose",
      icon: Award,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-3">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-bold text-green-900 mb-2">Unique Nature-Inspired Designs</h4>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Leaf-shaped chopping boards</li>
                <li>• Botanical silhouettes</li>
                <li>• Mixed-wood inlays</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-xl">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mb-3">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-bold text-amber-900 mb-2">Superior Quality Materials</h4>
              <ul className="text-sm text-amber-800 space-y-1">
                <li>• Food-safe premium wood</li>
                <li>• Handcrafted precision</li>
                <li>• Durable finishes</li>
              </ul>
            </div>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
            <h4 className="font-bold text-blue-900 mb-3">Strong Brand Story</h4>
            <p className="text-blue-800">Celebrating Kenyan craftsmanship, sustainability, and the beauty of African flora through functional art pieces that transform everyday cooking into an aesthetic experience.</p>
          </div>
        </div>
      )
    },
    {
      title: "Product Line",
      subtitle: "Functional Art for Every Kitchen",
      icon: ShoppingBag,
      content: (
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border-2 border-green-200 rounded-lg p-4 hover:shadow-lg transition">
            <h4 className="font-bold text-green-900 mb-2">Chopping Boards</h4>
            <p className="text-sm text-gray-700 mb-2">Leaf & botanical shapes</p>
            <p className="text-lg font-bold text-green-700">KES 1,500 - 2,000</p>
          </div>
          <div className="bg-white border-2 border-amber-200 rounded-lg p-4 hover:shadow-lg transition">
            <h4 className="font-bold text-amber-900 mb-2">Cooking Spoons</h4>
            <p className="text-sm text-gray-700 mb-2">Ergonomic & spatulas</p>
            <p className="text-lg font-bold text-amber-700">KES 400 - 800</p>
          </div>
          <div className="bg-white border-2 border-blue-200 rounded-lg p-4 hover:shadow-lg transition">
            <h4 className="font-bold text-blue-900 mb-2">Serving Bowls</h4>
            <p className="text-sm text-gray-700 mb-2">Salad & serving sets</p>
            <p className="text-lg font-bold text-blue-700">KES 1,200 - 1,800</p>
          </div>
          <div className="bg-white border-2 border-purple-200 rounded-lg p-4 hover:shadow-lg transition">
            <h4 className="font-bold text-purple-900 mb-2">Serving Trays</h4>
            <p className="text-sm text-gray-700 mb-2">Cheese boards & trays</p>
            <p className="text-lg font-bold text-purple-700">KES 1,500 - 2,000</p>
          </div>
          <div className="col-span-2 bg-gradient-to-r from-pink-50 to-rose-50 border-2 border-pink-200 rounded-lg p-4">
            <h4 className="font-bold text-pink-900 mb-2">Custom Gift Sets</h4>
            <p className="text-sm text-gray-700 mb-2">Curated collections for weddings, corporate gifts, housewarmings</p>
            <p className="text-lg font-bold text-pink-700">KES 2,500 - 5,000</p>
          </div>
        </div>
      )
    },
    {
      title: "Market Opportunity",
      subtitle: "Kenya's Growing Premium Kitchen Market",
      icon: TrendingUp,
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-blue-700">KES 11.4M</p>
              <p className="text-sm text-blue-900">Kitchenware Market 2025</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-green-700">+12.3%</p>
              <p className="text-sm text-green-900">Annual Growth Rate</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-purple-700">251 tons</p>
              <p className="text-sm text-purple-900">Wood Imports (2024)</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-xl">
            <h4 className="font-bold text-amber-900 mb-3">Target Customer Segments</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start space-x-2">
                <Users className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-amber-900">Urban Middle Class</p>
                  <p className="text-xs text-amber-700">Nairobi, Mombasa, Kisumu households</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <ShoppingBag className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-amber-900">Gift Buyers</p>
                  <p className="text-xs text-amber-700">Weddings, corporate, housewarmings</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Leaf className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-amber-900">Eco-Conscious</p>
                  <p className="text-xs text-amber-700">Sustainable product seekers</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Award className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-amber-900">Boutique Retailers</p>
                  <p className="text-xs text-amber-700">Premium homeware stores</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-red-50 p-4 rounded-lg">
            <p className="text-sm text-red-900">
              <strong>Global Context:</strong> Africa's wood kitchenware market projected to reach $317M by 2035 (+3% CAGR)
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Competitive Landscape",
      subtitle: "Our Position in the Market",
      icon: Target,
      content: (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">Competitor</th>
                  <th className="p-2 text-left">Strength</th>
                  <th className="p-2 text-left">Weakness</th>
                  <th className="p-2 text-left">Price Range</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-2 font-semibold">Imported Bamboo</td>
                  <td className="p-2 text-green-700">Low cost</td>
                  <td className="p-2 text-red-700">Generic, no story</td>
                  <td className="p-2">KES 200-500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-2 font-semibold">Local Artisans</td>
                  <td className="p-2 text-green-700">Authentic craft</td>
                  <td className="p-2 text-red-700">No branding/consistency</td>
                  <td className="p-2">KES 300-1,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-2 font-semibold">Online Marketplaces</td>
                  <td className="p-2 text-green-700">Convenience</td>
                  <td className="p-2 text-red-700">Price wars, low quality</td>
                  <td className="p-2">KES 150-800</td>
                </tr>
                <tr className="bg-green-50">
                  <td className="p-2 font-bold text-green-900">Our Brand</td>
                  <td className="p-2 text-green-700 font-semibold">Design + Quality + Story</td>
                  <td className="p-2 text-orange-700">New to market</td>
                  <td className="p-2 font-bold">KES 400-2,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-blue-50 p-3 rounded-lg text-center">
              <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="font-bold text-blue-900 text-sm">Superior Design</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg text-center">
              <Leaf className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="font-bold text-green-900 text-sm">Consistent Quality</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg text-center">
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="font-bold text-purple-900 text-sm">Brand Story</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Business Model",
      subtitle: "Multiple Revenue Streams",
      icon: DollarSign,
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
              <h4 className="font-bold text-blue-900 mb-3">Direct to Consumer (60%)</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Instagram & Facebook Shop</li>
                <li>• Weekend markets & pop-ups</li>
                <li>• E-commerce website</li>
                <li>• WhatsApp orders</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
              <h4 className="font-bold text-purple-900 mb-3">B2B Wholesale (30%)</h4>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• Boutique homeware stores</li>
                <li>• Gift shops</li>
                <li>• Hotels & restaurants</li>
                <li>• Interior design firms</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-4 rounded-xl">
            <h4 className="font-bold text-pink-900 mb-3">Custom Orders (10%)</h4>
            <ul className="text-sm text-pink-800 space-y-1">
              <li>• Corporate gifts with branding • Wedding favors & gift sets • Personalized items</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-gray-800">50-65%</p>
                <p className="text-xs text-gray-600">Gross Margin</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">KES 700</p>
                <p className="text-xs text-gray-600">Avg Net/Item</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">120-150</p>
                <p className="text-xs text-gray-600">Units for Break-even</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Financial Snapshot",
      subtitle: "6-Month Path to Profitability",
      icon: DollarSign,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-blue-900 mb-2">Startup Investment</h4>
            <p className="text-3xl font-bold text-blue-700">KES 100,000</p>
            <p className="text-sm text-blue-800 mt-1">Raw materials, prototyping, branding, marketing</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-xs text-green-700 mb-1">Month 1-2</p>
              <p className="font-bold text-green-900">Design & Launch</p>
              <p className="text-sm text-green-800">50-100 units</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-xs text-green-700 mb-1">Month 3-4</p>
              <p className="font-bold text-green-900">Market Testing</p>
              <p className="text-sm text-green-800">100-150 units</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-xs text-green-700 mb-1">Month 5-6</p>
              <p className="font-bold text-green-900">Scale & Wholesale</p>
              <p className="text-sm text-green-800">150-200 units</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <p className="text-xs text-purple-700 mb-1">Month 6</p>
              <p className="font-bold text-purple-900">Break-Even</p>
              <p className="text-sm text-purple-800">Achieved ✓</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg">
            <h4 className="font-bold text-amber-900 mb-2">Revenue Projections (Month 6)</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-amber-800">Monthly Revenue:</span>
                <span className="font-bold text-amber-900">KES 140,000 - 180,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-800">Production Costs:</span>
                <span className="font-bold text-amber-900">KES 60,000 - 75,000</span>
              </div>
              <div className="flex justify-between border-t border-amber-200 pt-2">
                <span className="text-amber-800 font-bold">Net Profit:</span>
                <span className="font-bold text-green-700">KES 65,000 - 105,000</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Operations Strategy",
      subtitle: "Lean & Scalable Model",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl">
            <h4 className="font-bold text-blue-900 mb-3">Outsourced Production</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white p-3 rounded-lg">
                <p className="font-semibold text-blue-800">✓ Partner with skilled woodworkers</p>
              </div>
              <div className="bg-white p-3 rounded-lg">
                <p className="font-semibold text-blue-800">✓ Retain design ownership</p>
              </div>
              <div className="bg-white p-3 rounded-lg">
                <p className="font-semibold text-blue-800">✓ Quality control in-house</p>
              </div>
              <div className="bg-white p-3 rounded-lg">
                <p className="font-semibold text-blue-800">✓ Branded finishing</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl">
            <h4 className="font-bold text-green-900 mb-3">Risk Mitigation</h4>
            <ul className="text-sm text-green-800 space-y-2">
              <li>• NDAs with production partners</li>
              <li>• Engraved/burned logo on all products</li>
              <li>• Simple production contracts</li>
              <li>• Design file & tooling ownership retained</li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl">
            <h4 className="font-bold text-purple-900 mb-3">Sourcing Strategy</h4>
            <ul className="text-sm text-purple-800 space-y-2">
              <li>• Local wood suppliers (mango, mvule, teak)</li>
              <li>• Sustainable forestry certification where available</li>
              <li>• Direct relationships with CNC workshops</li>
              <li>• Food-safe finishing materials from trusted suppliers</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Our Vision",
      subtitle: "Building Kenya's Premier Wooden Kitchenware Brand",
      icon: Rocket,
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="inline-block p-4 bg-gradient-to-br from-green-100 to-blue-100 rounded-full mb-4">
              <Rocket className="w-16 h-16 text-green-700" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">From Local to Regional Leader</h3>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-blue-700 mb-2">Year 1</p>
              <p className="text-sm text-blue-900">Establish brand in Nairobi</p>
              <p className="text-xs text-blue-700 mt-2">500+ units/month</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-purple-700 mb-2">Year 2</p>
              <p className="text-sm text-purple-900">Expand to major cities</p>
              <p className="text-xs text-purple-700 mt-2">1,000+ units/month</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-green-700 mb-2">Year 3+</p>
              <p className="text-sm text-green-900">Regional exports</p>
              <p className="text-xs text-green-700 mt-2">East Africa market</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-red-50 p-6 rounded-xl">
            <h4 className="font-bold text-amber-900 mb-3">Impact Goals</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-start space-x-2">
                <Leaf className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-gray-800">Support local artisans & sustainable forestry practices</p>
              </div>
              <div className="flex items-start space-x-2">
                <Award className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                <p className="text-gray-800">Elevate perception of Kenyan-made products</p>
              </div>
              <div className="flex items-start space-x-2">
                <Users className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                <p className="text-gray-800">Create employment in woodworking communities</p>
              </div>
              <div className="flex items-start space-x-2">
                <ShoppingBag className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                <p className="text-gray-800">Make beautiful, sustainable kitchenware accessible</p>
              </div>
            </div>
          </div>

          <div className="text-center bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700 italic">
              "Every piece tells a story of Kenyan craftsmanship, nature's beauty, and sustainable living"
            </p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const CurrentIcon = slides[currentSlide].icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            Premium Wooden Kitchenware Kenya
          </h1>
          <p className="text-sm text-gray-600 mt-1">Investor Pitch Deck</p>
        </div>

        {/* Main Slide */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-6">
          {/* Slide Header */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white bg-opacity-20 rounded-full">
                <CurrentIcon className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">{slides[currentSlide].title}</h2>
                <p className="text-green-100 text-lg">{slides[currentSlide].subtitle}</p>
              </div>
            </div>
          </div>

          {/* Slide Content */}
          <div className="p-8 min-h-[400px]">
            {slides[currentSlide].content}
          </div>

          {/* Navigation */}
          <div className="bg-gray-50 p-4 flex items-center justify-between border-t">
            <button
              onClick={prevSlide}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                Slide {currentSlide + 1} of {slides.length}
              </span>
            </div>

            <button
              onClick={nextSlide}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-2 flex-wrap">
          {slides.map((slide, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                currentSlide === index
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {index + 1}. {slide.title}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Use arrow buttons or click slide numbers to navigate</p>
          <p className="mt-2 text-xs text-gray-500">Export as PDF using browser print function (Ctrl/Cmd + P)</p>
        </div>
      </div>
    </div>
  );
};

export default PitchDeck;
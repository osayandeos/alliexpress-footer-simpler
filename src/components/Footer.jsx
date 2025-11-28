import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 pt-10 pb-6 text-sm">
      {/* TOP SECTION */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 px-6">

        {/* Customer Service */}
        <div>
          <h3 className="font-semibold mb-3">Customer service</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline">Help Center</a></li>
            <li><a href="#" className="hover:underline">Transaction Services</a></li>
            <li><a href="#" className="hover:underline">Agreement for non-EU/UK Consumers</a></li>
            <li><a href="#" className="hover:underline">Terms and Conditions for EU/EEA/UK Consumers (Transactions)</a></li>
            <li><a href="#" className="hover:underline">Take our feedback survey</a></li>
          </ul>
        </div>

        {/* Shopping with us */}
        <div>
          <h3 className="font-semibold mb-3">Shopping with us</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline">Making payments</a></li>
            <li><a href="#" className="hover:underline">Delivery options</a></li>
            <li><a href="#" className="hover:underline">Buyer Protection</a></li>
          </ul>
        </div>

        {/* Collaborate */}
        <div>
          <h3 className="font-semibold mb-3">Collaborate with us</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline">Partnerships</a></li>
            <li><a href="#" className="hover:underline">Affiliate program</a></li>
            <li><a href="#" className="hover:underline">DS Center</a></li>
            <li><a href="#" className="hover:underline">Seller Log In</a></li>
            <li><a href="#" className="hover:underline">Non-Chinese Seller Registration</a></li>
            <li><a href="#" className="hover:underline">Become a payment partner with us</a></li>
          </ul>
        </div>

        {/* Pay with */}
        <div>
          <h3 className="font-semibold mb-3">Pay with</h3>

          {/* PLACE TO PUT YOUR PAYMENT IMAGES */}
          {/* ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓ */}
          <div className="flex flex-wrap gap-2">
            {/* Replace these <div> with <img src="yourimage" /> */}
            <img src="/src/images/americanexpress.jpeg" alt="" className="w-12 h-6 bg-white border rounded"/>
            <img src="/src/images/JCB-logo.jpeg" alt="" className="w-12 h-6 bg-white border rounded"/>
            <img src="/src/images/master-card-2962135_640.png" alt="" className="w-12 h-6 bg-white border rounded"/>
            <img src="/src/images/opay-logo.jpeg" alt="" className="w-12 h-6 bg-white border rounded"/>
            <img src="/src/images/verve-image.png" alt="" className="w-12 h-6 bg-white border rounded"/>
            <img src="/src/images/visa-6850402_640.png" alt="" className="w-12 h-6 bg-white border rounded"/>
          </div>
        </div>

        {/* Socials */}
        <div>
          <h3 className="font-semibold mb-3">Stay connected</h3>
          <div className="flex gap-3">
            <img src="/src/images/facebook-7442092_640.png" alt="" className="w-6 h-6 bg-gray-400 rounded"/>
            <img src="/src/images/instagram-logo.png" alt="" className="w-6 h-6 bg-gray-400 rounded"/>
            <img src="/src/images/messenger-logo.png" alt="" className="w-6 h-6 bg-gray-400 rounded"/>
            <img src="/src/images/twitter-logo.png" alt="" className="w-6 h-6 bg-gray-400 rounded"/>
            <img src="/src/images/whatsapp-logo.jpeg" alt="" className="w-6 h-6 bg-gray-400 rounded"/>
            
          </div>
        </div>

      </div>


      {/* SECOND ROW */}
      <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 px-6">

        {/* Help */}
        <div>
          <h3 className="font-semibold mb-3">Help</h3>
          <p className="text-gray-600">
            Help Center, Disputes & Reports, Return&refund policy, Report IPR infringement,
            DSA/OSA Information, Integrity Compliance, Transparency Center,
            Submit report (non-registered users)
          </p>
        </div>

        {/* Languages */}
        <div>
          <h3 className="font-semibold mb-3">AliExpress Multi-Language Sites</h3>
          <p className="text-gray-600">
            Russian, Portuguese, Spanish, French, German, Italian, Dutch,
            Turkish, Japanese, Korean, Thai, Arabic, Hebrew, Polish
          </p>
        </div>

      </div>

      {/* THIRD ROW */}
      <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 px-6">

        {/* Categories */}
        <div>
          <h3 className="font-semibold mb-3">Browse by Category</h3>
          <p className="text-gray-600">
            All Popular, Product, Promotion, Low Price, Great Value, Reviews, Wiki, Blog, Video
          </p>
        </div>

        {/* Group */}
        <div>
          <h3 className="font-semibold mb-3">Alibaba Group</h3>
          <p className="text-gray-600">
            Alibaba Group Website, AliExpress, Alimama, Alipay, Fliggy,
            Alibaba Cloud, Alibaba International, AliTelecom, DingTalk,
            Juhuasuan, Taobao Marketplace, Tmall, Taobao Global, AliOS, 1688
          </p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t mt-10 pt-4 text-center text-xs text-gray-500">
        Intellectual Property Protection · Privacy Policy · Sitemap · Terms of Use · Information for EU consumers · Legal Information / Imprint · Transaction Services Agreement
      </div>

    </footer>
  );
};

export default Footer;

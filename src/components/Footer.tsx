

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-sm text-gray-600">
      {/* Top CTA Section */}
      <div className="bg-black text-white rounded-xl mx-4 mt-8 p-6 md:flex items-center justify-between">
        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-0">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-2">
          <div className="flex items-center bg-white text-black rounded-full px-4 py-2 w-full md:w-72">
            <i className="fa fa-envelope mr-2" />
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full bg-transparent focus:outline-none"
            />
          </div>
          <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-200">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 px-6 py-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <h3 className="text-xl font-bold text-black mb-3">SHOP.CO</h3>
          <p className="mb-4">
            We have clothes that suit your style and which you're proud to wear.
            From women to men.
          </p>
          <div className="flex gap-4 text-lg">
            <i className="fa fa-twitter" />
            <i className="fa fa-facebook" />
            <i className="fa fa-instagram" />
            <i className="fa fa-pinterest" />
          </div>
        </div>

        {/* Link Columns */}
        <div>
          <h4 className="font-semibold text-black mb-3">Company</h4>
          <ul className="space-y-2">
            <li><a href="#">About</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">Works</a></li>
            <li><a href="#">Career</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-black mb-3">Help</h4>
          <ul className="space-y-2">
            <li><a href="#">Customer Support</a></li>
            <li><a href="#">Delivery Details</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-black mb-3">FAQ</h4>
          <ul className="space-y-2">
            <li><a href="#">Account</a></li>
            <li><a href="#">Manage Deliveries</a></li>
            <li><a href="#">Orders</a></li>
            <li><a href="#">Payments</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-black mb-3">Resources</h4>
          <ul className="space-y-2">
            <li><a href="#">Free eBooks</a></li>
            <li><a href="#">Development Tutorial</a></li>
            <li><a href="#">How to - Blog</a></li>
            <li><a href="#">Youtube Playlist</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-300 px-6 py-4 flex flex-col md:flex-row justify-between items-center">
        <p>Shop.co © 2000-2023, All Rights Reserved</p>
        
      </div>
    </footer>
  )
}

export default Footer
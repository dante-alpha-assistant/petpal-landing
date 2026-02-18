import { useState } from 'react'

const faqs = [{"question":"How does the PetPal smart collar work?","answer":"The PetPal smart collar uses advanced sensors to continuously track your pet's activity, sleep patterns, heart rate, and other vital signs. This data is sent to the PetPal app via Bluetooth/WiFi."},{"question":"What kind of health issues can PetPal detect?","answer":"PetPal's AI analyzes patterns to alert you to anomalies that could indicate a range of issues, including UTIs, cardiac problems, obesity, anxiety, and changes in mobility that require veterinary attention."},{"question":"Is the collar comfortable and safe for my pet?","answer":"Yes, the PetPal collar is designed to be lightweight, comfortable, and durable. It's made from pet-safe materials and comes in various sizes to ensure a perfect fit for nearly any dog or cat."},{"question":"Do I need a Wi-Fi connection for the collar to work?","answer":"The collar collects data independently. It syncs with your app via Bluetooth when nearby or uploads data via a connected Wi-Fi network if configured, ensuring continuous monitoring even when you're away."},{"question":"How do the telehealth consultations work?","answer":"With the Pro plan, you can initiate a video or chat consultation directly within the PetPal app. Share your pet's health data with the vet in real-time to get expert advice without leaving home."},{"question":"What if my pet accidentally damages the collar?","answer":"PetPal collars are built to be robust. However, if accidental damage occurs, our warranty typically covers defects. For wear-and-tear or accidental damage, we offer affordable replacement options."}];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((item, i) => (
        <div key={i} className="border border-gray-800 rounded-xl overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left text-white hover:bg-white/5 transition-colors"
          >
            <span className="font-medium">{item.question}</span>
            <span className={`transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}>▾</span>
          </button>
          {open === i && (
            <div className="px-6 pb-4 text-gray-400 text-sm leading-relaxed">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}

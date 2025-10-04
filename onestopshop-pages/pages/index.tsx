import Head from 'next/head'
import Image from 'next/image'

const products = [
  {
    id: 1,
    name: 'Product 1',
    price: 19.99,
    image: 'https://via.placeholder.com/400',
  },
  // Add more sample products
]

export default function Home() {
  return (
    &lt;>
      &lt;Head>
        &lt;title>OneStopShop&lt;/title>
        &lt;meta name="description" content="Your one-stop shop for all your needs" />
        &lt;meta name="viewport" content="width=device-width, initial-scale=1" />
        &lt;link rel="icon" href="/favicon.ico" />
      &lt;/Head>
      &lt;main className="container py-8">
        &lt;h1 className="text-3xl font-bold mb-4">Featured Products&lt;/h1>
        &lt;div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            &lt;div key={product.id} className="product-card">
              &lt;Image
                src={product.image}
                width={400}
                height={400}
                className="w-full h-48 object-cover"
                alt={product.name}
              />
              &lt;div className="p-4">
                &lt;h2 className="text-lg font-semibold">{product.name}&lt;/h2>
                &lt;p className="text-gray-600">${product.price}&lt;/p>
              &lt;/div>
            &lt;/div>
          ))}
        &lt;/div>
      &lt;/main>
    &lt;/>
  )
}
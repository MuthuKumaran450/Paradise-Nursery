const makePlant = (id, name, category, price, description, image) => ({
  id, name, category, price, description, image
});

export const categories = [
  "Air Purifying Plants",
  "Low Maintenance Plants",
  "Indoor Flowering Plants"
];

export const plants = [
  makePlant(1, "Snake Plant", categories[0], 499, "A hardy architectural plant known for helping freshen indoor spaces.", "https://images.unsplash.com/photo-1593482892290-f54927ae2b3b?w=800"),
  makePlant(2, "Peace Lily", categories[0], 599, "Elegant deep-green leaves with graceful white blooms.", "https://images.unsplash.com/photo-1597055181300-a8b4be6f4f3f?w=800"),
  makePlant(3, "Areca Palm", categories[0], 799, "A lush tropical palm that adds a soft, natural feel.", "https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=800"),
  makePlant(4, "Spider Plant", categories[0], 349, "An easy-growing plant with arching striped leaves.", "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=800"),
  makePlant(5, "Rubber Plant", categories[0], 699, "Glossy broad leaves make this a striking indoor feature.", "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800"),
  makePlant(6, "Boston Fern", categories[0], 449, "Feathery fronds bring a fresh woodland look indoors.", "https://images.unsplash.com/photo-1597055181300-a8b4be6f4f3f?w=800"),
  makePlant(7, "ZZ Plant", categories[1], 549, "A resilient plant with shiny leaves that tolerates low light.", "https://images.unsplash.com/photo-1632207691143-643e2e2f5e6a?w=800"),
  makePlant(8, "Pothos", categories[1], 299, "A trailing vine that looks lovely on shelves and hanging planters.", "https://images.unsplash.com/photo-1600411832986-5a447f3c3f9b?w=800"),
  makePlant(9, "Jade Plant", categories[1], 399, "A compact succulent with fleshy oval leaves.", "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=800"),
  makePlant(10, "Aloe Vera", categories[1], 329, "A sun-loving succulent with sculptural, fleshy leaves.", "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800"),
  makePlant(11, "Chinese Evergreen", categories[1], 649, "Decorative patterned foliage and an adaptable nature.", "https://images.unsplash.com/photo-1597055181300-a8b4be6f4f3f?w=800"),
  makePlant(12, "Philodendron", categories[1], 499, "Heart-shaped foliage that brings an inviting tropical touch.", "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800"),
  makePlant(13, "Anthurium", categories[2], 899, "Glossy leaves and vivid heart-shaped flowers.", "https://images.unsplash.com/photo-1597055181300-a8b4be6f4f3f?w=800"),
  makePlant(14, "African Violet", categories[2], 399, "A compact flowering plant with soft, colorful blooms.", "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800"),
  makePlant(15, "Orchid", categories[2], 999, "Elegant long-lasting blooms for a sophisticated display.", "https://images.unsplash.com/photo-1566907225472-5e7e9e6b7e6d?w=800"),
  makePlant(16, "Kalanchoe", categories[2], 449, "A cheerful succulent that produces clusters of flowers.", "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800"),
  makePlant(17, "Bromeliad", categories[2], 749, "A tropical statement plant with a colorful central flower spike.", "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800"),
  makePlant(18, "Jasmine", categories[2], 599, "A fragrant flowering plant that adds a delicate touch.", "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800")
];
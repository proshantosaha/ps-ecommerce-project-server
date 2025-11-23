const Reviews = require("../reviews/review.model");
const { successResponse, errorResponse } = require("../utils/responseHandler");
const Products = require("./product.model");

const createNewProducts = async (req, res, next) => {
  try {
    const newProduct = new Products({
      ...req.body,
    });

    const savedProduct = await newProduct.save();

    const reviews = await Reviews.find({ productId: savedProduct._id });

    if (reviews.length > 0) {
      const totalRating = reviews.reduce(
        (acc, review) => acc + review.rating,
        0
      );

      const averageRating = totalRating / reviews.length;
      savedProduct.rating = averageRating;
      await savedProduct.save();
    }

    // ✅ Pass positional arguments
    successResponse(res, 200, "Successfully created product", savedProduct);

  } catch (error) {
    // ✅ Pass positional arguments
    errorResponse(res, 500, "Failed to create product", error);
  }
};

const getAllProducts = async (req, res) => {
    try {
        const { category, color, minPrice, maxPrice, page = 1, limit = 10 } = req.query;
        const filter = {};

        if (category && category !== 'all') filter.category = category;
        if (color && color !== 'all') filter.color = color;

        const min = parseFloat(minPrice);
        const max = parseFloat(maxPrice);
        if (!isNaN(min) || !isNaN(max)) {
            filter.price = {};
            if (!isNaN(min)) filter.price.$gte = min;
            if (!isNaN(max)) filter.price.$lte = max;
        }

        const pageNum = parseInt(page) > 0 ? parseInt(page) : 1;
        const limitNum = parseInt(limit) > 0 ? parseInt(limit) : 10;
        const skip = (pageNum - 1) * limitNum;

        const totalProducts = await Products.countDocuments(filter);
        const totalPages = Math.ceil(totalProducts / limitNum);

        const products = await Products.find(filter)
            .skip(skip)
            .limit(limitNum)
            .populate('author', 'email username')
            .sort({ createdAt: -1 });

        return successResponse(res, 200, "Products fetched successfully", {
            products,
            totalProducts,
            totalPages,
            currentPage: pageNum
        });
    } catch (error) {
        return errorResponse(res, 500, "Failed to get all products", error);
    }
};


const getSingleProducts = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Products.findById(id).populate("author", "username email");

    if (!product) {
      return errorResponse(res, 404, "Product not found");
    }

    const reviews = await Reviews.find({ productId: id }).populate(
      "userId",
      "username email"
    );

    return successResponse(res, 200, "Product fetched successfully", {
      product,
      reviews,
    });
  } catch (error) {
    return errorResponse(res, 500, "Failed to get single product", error);
  }
};


const updateProductById = async (req, res) => {
  const productId = req.params.id;

  try {
    const updateProduct = await Products.findByIdAndUpdate(
      productId,
      { ...req.body },
      {
        new: true,
      }
    );

    if (!updateProduct) {
           return errorResponse(res, 404, "Product not found");

    }

      return successResponse(res, 200, "Product updated successfully", updateProduct);

  } catch (error) {
return errorResponse(res, 500, "Failed to update product", error);

  }
};


const deleteProductById =async (req, res) => {
  const productId = req.params.id;

  try {
    const deleteProduct = await Products.findByIdAndDelete(
      productId);

    if (!deleteProduct) {
           return errorResponse(res, 404, "Product not found");

    }
    await Reviews.deleteMany({productId})

       return successResponse(res, 200, "Product deleted successfully");
;
  } catch (error) {
       return errorResponse(res, 500, "Failed to delete product", error);

  }
};



module.exports = {
  createNewProducts,
  getAllProducts,
  getSingleProducts,
  updateProductById,
  deleteProductById
};

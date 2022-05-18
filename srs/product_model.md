# Product Data Model

## Product Data

### Attributes

| Attribute | Type | Example | Notes |
|---|---|---|---|
| title | text | Angus Beef </br> New York Roast |
| description | richtext | 	This boneless roast features finely marbled lean meat. Out of the oven, the meat is incredibly tender and practically melts in your mouth. Cut from the short loin an Angus cattle, a breed known for its juicy, flavorful beef. Whether you're hosting an intimate dinner or a larger group, this succulent roast is sure to impress. |
| type | text | Beef |
| vendor | text | WFF |

### Tags

| Purpose | Format | Example | Notes |
|---|---|---|---|
| Product Badge | badge_collection:<badge_name> | badge_collection:USDA Choice | Valid badge names: USDA Choice,USDA Prime flame,Kurobota,Berkshire,USDA Organic,Organic flame,Grass Fed,Wild Caught,Black Angus,Never Ever,Air Chilled,Wagyu,USDA Prime flame

### Images

| Purpose | Alt Text Format | Alt Text Example | Notes |
|---|---|---|---|
| Nutritional table | nutritional table | nutritional table | Specific alt text determines the image for the nutritional table

### Metafields

| Namespace | Key | Type | Example | Notes |
|---|---|---|---|---|
| wildfox | aging | String | | nutrifacts |
| wildfox | allergens | String | | nutrifacts |
| wildfox | alternate_img_url | String | https://cdn.shopify.com/s/files/1/2530/7762/products/1225-beef-ny-roast.jpg?v=1571713018 | Used to provide a second image to Algolia which only indexes the featured image |
| wildfox | calories | String | | nutrifacts |
| wildfox | country_of_origin | String | US | nutrifacts |
| wildfox | diet | String | | nutrifacts |
| wildfox | ingredients | String | beef | nutrifacts |
| wildfox | is_frozen | String | Frozen | nutrifacts |
| wildfox | max_weight | String | 5.0 | |
| wildfox | min_weight | String | 2.75 | |
| wildfox | package_type | String | Vacuum Sealed Bag | nutrifacts |
| wildfox | package_dimensions | String | | nutrifacts |
| wildfox | price_per_unit | String | 9.37 | |
| wildfox | product_sub | String | *Contains up to 8% of a solution of chicken broth, carrageenan, and sea salt. | Subtitle |
| wildfox | quantity | String | | nutrifacts |
| wildfox | quantity_units_pieces | String | 1 | |
| wildfox | religion | String | | nutrifacts |
| wildfox | servings | String | 1 | |
| wildfox | total_shelf_life | String | 365 | unused |
| wildfox | videos | String | | |

## Variant Data

### Attributes

| Attribute | Type | Example | Notes |
|---|---|---|---|
| price | integer | 2300 | Price, in cents |
| image | image | | The variant image

### Metafields

| Namespace | Key | Type | Example | Notes |
|---|---|---|---|---|
| wildfox | net_weight | String | 1 | |

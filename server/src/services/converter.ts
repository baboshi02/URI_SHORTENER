import { converterModel, IConverter } from "../models/converter";
import { QueryFilter } from "mongoose";

/**
 * @params query of type query
 * @returns returns the document
 */
export const getUrl = async (query: QueryFilter<IConverter>) => {
  const original_url = await converterModel.findOne(query);
  if (!original_url) return null;
  return original_url;
};

/**
 * @params originalURL the original url you want to shorten
 * @params shortenedURL the shortened version of the url
 * @returns returns the docuemnt
 */
export const setUrl = async (originalURL: string, shortenedURL: string) => {
  return await converterModel.create({ originalURL, shortenedURL });
};

export const urlExists = async (url: string) => {
  return await converterModel.exists({
    $or: [{ originalURL: url }, { shortenedURL: url }],
  });
};

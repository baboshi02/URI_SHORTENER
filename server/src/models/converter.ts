import { model, Schema } from "mongoose";

export interface IConverter {
  shortenedURL: string;
  originalURL: string;
}

const convertersSchema = new Schema<IConverter>({
  shortenedURL: { required: true, type: Schema.Types.String },
  originalURL: { required: true, type: Schema.Types.String },
});

export const converterModel = model<IConverter>("Converter", convertersSchema);

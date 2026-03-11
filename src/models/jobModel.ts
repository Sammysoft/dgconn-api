import { Schema, model, Document } from 'mongoose';

export interface IJob extends Document {
    account: Schema.Types.ObjectId,
    title: string,
    description: string,
    requirements: string,
    budget: string,
    skills: string,
    deadline: Date,
    tool: string,
    status: string,
    applications: Schema.Types.ObjectId[]
}

const jobSchema = new Schema<IJob>({
    account: { type: Schema.Types.ObjectId, ref: "AccountModel" },
    title: { type: String, required: true },
    description: { type: String, required: true },
    requirements: { type: String, required: true },
    budget: { type: String, required: true },
    skills: { type: String, required: true },
    deadline: { type: Date, default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), required: true },
    tool: { type: String, required: true },
    status: { type: String, default: 'pending', enum: ["pending", "active", 'completed', "abandoned"] },
    applications: [{ type: Schema.Types.ObjectId, ref: 'AccountModel' }]
}, { timestamps: true })

export const JobModel = model("Jobs", jobSchema);
ALTER TABLE "users" ALTER COLUMN "employee_id" DROP NOT NULL;

ALTER TABLE "users" DROP CONSTRAINT "users_employee_id_fkey";

ALTER TABLE "users"
ADD CONSTRAINT "users_employee_id_fkey"
FOREIGN KEY ("employee_id") REFERENCES "employees"("id")
ON DELETE SET NULL ON UPDATE CASCADE;

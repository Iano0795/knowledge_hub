import { Test } from "@nestjs/testing";
import {
  INestApplication,
  HttpStatus,
  ExecutionContext,
  CallHandler,
} from "@nestjs/common";
import request from "supertest";
import { ACGuard } from "nest-access-control";
import { DefaultAuthGuard } from "../../auth/defaultAuth.guard";
import { ACLModule } from "../../auth/acl.module";
import { AclFilterResponseInterceptor } from "../../interceptors/aclFilterResponse.interceptor";
import { AclValidateRequestInterceptor } from "../../interceptors/aclValidateRequest.interceptor";
import { map } from "rxjs";
import { EventMetaController } from "../eventMeta.controller";
import { EventMetaService } from "../eventMeta.service";

const nonExistingId = "nonExistingId";
const existingId = "existingId";
const CREATE_INPUT = {
  createdAt: new Date(),
  endAt: new Date(),
  id: "exampleId",
  regUrl: "exampleRegUrl",
  startAt: new Date(),
  updatedAt: new Date(),
  venue: "exampleVenue",
};
const CREATE_RESULT = {
  createdAt: new Date(),
  endAt: new Date(),
  id: "exampleId",
  regUrl: "exampleRegUrl",
  startAt: new Date(),
  updatedAt: new Date(),
  venue: "exampleVenue",
};
const FIND_MANY_RESULT = [
  {
    createdAt: new Date(),
    endAt: new Date(),
    id: "exampleId",
    regUrl: "exampleRegUrl",
    startAt: new Date(),
    updatedAt: new Date(),
    venue: "exampleVenue",
  },
];
const FIND_ONE_RESULT = {
  createdAt: new Date(),
  endAt: new Date(),
  id: "exampleId",
  regUrl: "exampleRegUrl",
  startAt: new Date(),
  updatedAt: new Date(),
  venue: "exampleVenue",
};

const service = {
  createEventMeta() {
    return CREATE_RESULT;
  },
  eventMetas: () => FIND_MANY_RESULT,
  eventMeta: ({ where }: { where: { id: string } }) => {
    switch (where.id) {
      case existingId:
        return FIND_ONE_RESULT;
      case nonExistingId:
        return null;
    }
  },
};

const basicAuthGuard = {
  canActivate: (context: ExecutionContext) => {
    const argumentHost = context.switchToHttp();
    const request = argumentHost.getRequest();
    request.user = {
      roles: ["user"],
    };
    return true;
  },
};

const acGuard = {
  canActivate: () => {
    return true;
  },
};

const aclFilterResponseInterceptor = {
  intercept: (context: ExecutionContext, next: CallHandler) => {
    return next.handle().pipe(
      map((data) => {
        return data;
      })
    );
  },
};
const aclValidateRequestInterceptor = {
  intercept: (context: ExecutionContext, next: CallHandler) => {
    return next.handle();
  },
};

describe("EventMeta", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: EventMetaService,
          useValue: service,
        },
      ],
      controllers: [EventMetaController],
      imports: [ACLModule],
    })
      .overrideGuard(DefaultAuthGuard)
      .useValue(basicAuthGuard)
      .overrideGuard(ACGuard)
      .useValue(acGuard)
      .overrideInterceptor(AclFilterResponseInterceptor)
      .useValue(aclFilterResponseInterceptor)
      .overrideInterceptor(AclValidateRequestInterceptor)
      .useValue(aclValidateRequestInterceptor)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  test("POST /eventMetas", async () => {
    await request(app.getHttpServer())
      .post("/eventMetas")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        endAt: CREATE_RESULT.endAt.toISOString(),
        startAt: CREATE_RESULT.startAt.toISOString(),
        updatedAt: CREATE_RESULT.updatedAt.toISOString(),
      });
  });

  test("GET /eventMetas", async () => {
    await request(app.getHttpServer())
      .get("/eventMetas")
      .expect(HttpStatus.OK)
      .expect([
        {
          ...FIND_MANY_RESULT[0],
          createdAt: FIND_MANY_RESULT[0].createdAt.toISOString(),
          endAt: FIND_MANY_RESULT[0].endAt.toISOString(),
          startAt: FIND_MANY_RESULT[0].startAt.toISOString(),
          updatedAt: FIND_MANY_RESULT[0].updatedAt.toISOString(),
        },
      ]);
  });

  test("GET /eventMetas/:id non existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/eventMetas"}/${nonExistingId}`)
      .expect(HttpStatus.NOT_FOUND)
      .expect({
        statusCode: HttpStatus.NOT_FOUND,
        message: `No resource was found for {"${"id"}":"${nonExistingId}"}`,
        error: "Not Found",
      });
  });

  test("GET /eventMetas/:id existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/eventMetas"}/${existingId}`)
      .expect(HttpStatus.OK)
      .expect({
        ...FIND_ONE_RESULT,
        createdAt: FIND_ONE_RESULT.createdAt.toISOString(),
        endAt: FIND_ONE_RESULT.endAt.toISOString(),
        startAt: FIND_ONE_RESULT.startAt.toISOString(),
        updatedAt: FIND_ONE_RESULT.updatedAt.toISOString(),
      });
  });

  test("POST /eventMetas existing resource", async () => {
    const agent = request(app.getHttpServer());
    await agent
      .post("/eventMetas")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        endAt: CREATE_RESULT.endAt.toISOString(),
        startAt: CREATE_RESULT.startAt.toISOString(),
        updatedAt: CREATE_RESULT.updatedAt.toISOString(),
      })
      .then(function () {
        agent
          .post("/eventMetas")
          .send(CREATE_INPUT)
          .expect(HttpStatus.CONFLICT)
          .expect({
            statusCode: HttpStatus.CONFLICT,
          });
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
